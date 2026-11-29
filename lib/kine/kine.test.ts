import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { describe, test } from "node:test";
import { CODE_ALPHABET, cleanText, formatDevice, newCode, normalizeCode, normalizeDevice, parseEquipos, parseTipo } from "./codes.ts";
import {
  codeTag, generateLicenseKeys, licensePayload, readLicense, readStatus, samePassword, signLicense, signToken, verifyLicense, verifyToken,
} from "./crypto.ts";
import {
  DOWNLOAD_TOKEN_SEC, LIMITS, MAX_DOWNLOADS_PER_CODE, PANEL_SESSION_SEC, activateDevice, authorizeDownload, changeCode,
  checkForDownload, checkStatus, createForBuyer, isPanelSession, newPanelSession, newPathname, publishVersion, tipoOfPathname,
  tooManyAttempts,
} from "./service.ts";
import type { Redis } from "@upstash/redis";
import { MemoryCodeStore, RedisCodeStore } from "./store.ts";

const SECRET = "secreto-de-prueba-con-mas-de-32-caracteres!!";
const T0 = Date.UTC(2026, 10, 28, 12, 0, 0);
const PC = "0123456789abcdef";
const TABLET = "fedcba9876543210";
const OTRA_PC = "aaaaaaaaaaaaaaaa";
const KEYS = generateLicenseKeys();

async function storeWithCode(equipos: number): Promise<{ store: MemoryCodeStore; code: string }> {
  const store = new MemoryCodeStore(() => T0);
  const res = await createForBuyer(store, KEYS.privateKeyB64, { name: "Kinesiología Centro", equipos, note: "Lic. Gómez" }, T0);
  assert.ok(res.ok);
  return { store, code: res.record.code };
}

async function activate(store: MemoryCodeStore, code: string, device: string, tipo = "pc", at = T0) {
  return activateDevice(store, KEYS.privateKeyB64, { code, device, tipo, model: tipo === "pc" ? "PC-RECEPCION" : "Samsung Tab A9" }, at);
}

describe("códigos", () => {
  test("los códigos nuevos tienen el formato KINE-XXXX-XXXX sin letras confusas", () => {
    for (let i = 0; i < 200; i++) {
      const code = newCode();
      assert.match(code, /^KINE-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
      for (const ch of code.slice(5).replace("-", "")) assert.ok(CODE_ALPHABET.includes(ch), ch);
    }
  });

  test("acepta el código como lo escriba la persona", () => {
    assert.equal(normalizeCode("KINE-7K3P-9QXA"), "KINE-7K3P-9QXA");
    assert.equal(normalizeCode(" kine 7k3p 9qxa "), "KINE-7K3P-9QXA");
    assert.equal(normalizeCode("7K3P9QXA"), "KINE-7K3P-9QXA");
    assert.equal(normalizeCode("kine7k3p9qxa"), "KINE-7K3P-9QXA");
  });

  test("rechaza lo que no puede ser un código", () => {
    for (const bad of ["", "KINE-7K3P", "KINE-7K3P-9QXA1", "KINE-0OIL-1234", "RODA-7K3P-9QXA", 1234, null, "x".repeat(50)]) {
      assert.equal(normalizeCode(bad), null, String(bad));
    }
  });

  test("clave del equipo, tipo, cantidad de equipos y textos", () => {
    assert.equal(normalizeDevice(" 0123456789ABCDEF "), PC);
    assert.equal(normalizeDevice("0123-4567-89AB-CDEF"), PC, "como la muestra Kine");
    assert.equal(formatDevice(PC), "0123-4567-89AB-CDEF");
    assert.equal(normalizeDevice("0123"), null);
    assert.equal(normalizeDevice("zz23456789abcdef"), null);
    assert.equal(parseTipo("pc"), "pc");
    assert.equal(parseTipo("tablet"), "tablet");
    assert.equal(parseTipo("celular"), null);
    assert.equal(parseEquipos("3"), 3);
    assert.equal(parseEquipos(0), null);
    assert.equal(parseEquipos(21), null);
    assert.equal(parseEquipos("2.5"), null);
    assert.equal(cleanText("  <b>Kine</b>\n  Centro\u0007 ", 60), "bKine/b Centro");
  });
});

describe("firmas", () => {
  test("token: vale con la clave y antes de vencer; si lo tocan, no vale", () => {
    const token = signToken(SECRET, { k: "descarga", c: "KINE-7K3P-9QXA", exp: 1000 });
    assert.deepEqual(verifyToken(SECRET, token, 999), { k: "descarga", c: "KINE-7K3P-9QXA", exp: 1000 });
    assert.equal(verifyToken(SECRET, token, 1001), null, "vencido");
    assert.equal(verifyToken("otra-clave-distinta-de-32-caracteres-xx", token, 999), null, "otra clave");
    const [, sig] = token.split(".");
    const forged = Buffer.from(JSON.stringify({ k: "descarga", c: "KINE-AAAA-AAAA", exp: 1000 })).toString("base64url");
    assert.equal(verifyToken(SECRET, `${forged}.${sig}`, 999), null);
    assert.equal(verifyToken(SECRET, "basura", 999), null);
  });

  test("clave del panel", () => {
    assert.ok(samePassword("Clave-Del-Panel-123", "Clave-Del-Panel-123"));
    assert.ok(!samePassword("clave-del-panel-123", "Clave-Del-Panel-123"));
    assert.ok(!samePassword("", "Clave-Del-Panel-123"));
    assert.ok(!samePassword(undefined, "Clave-Del-Panel-123"));
  });

  test("licencia: vale solo para ese equipo y con esa clave", () => {
    const tag = codeTag(KEYS.privateKeyB64, "KINE-7K3P-9QXA");
    assert.match(tag, /^[0-9a-f]{16}$/);
    const license = signLicense(KEYS.privateKeyB64, PC, tag, 1_800_000_000);
    assert.match(license, /^K1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);
    assert.ok(verifyLicense(KEYS.publicKeyB64, license, PC));
    assert.ok(!verifyLicense(KEYS.publicKeyB64, license, OTRA_PC), "otro equipo");
    assert.ok(!verifyLicense(generateLicenseKeys().publicKeyB64, license, PC), "otra clave");
    assert.deepEqual(readLicense(KEYS.privateKeyB64, license), { device: PC, tag, issuedAt: 1_800_000_000 });
    assert.equal(readLicense(generateLicenseKeys().privateKeyB64, license), null, "firmada por otra web");
  });

  test("la etiqueta del código no se puede sacar sin la clave (no es un hash simple)", () => {
    const tag = codeTag(KEYS.privateKeyB64, "KINE-7K3P-9QXA");
    assert.notEqual(tag, createHash("sha256").update("KINE-7K3P-9QXA").digest("hex").slice(0, 16));
    assert.notEqual(tag, codeTag(generateLicenseKeys().privateKeyB64, "KINE-7K3P-9QXA"), "otra clave, otra etiqueta");
    assert.equal(tag, codeTag(KEYS.privateKeyB64, "KINE-7K3P-9QXA"), "siempre la misma con la misma clave");
  });

  test("licencia: no se puede cambiar el equipo ni inventar una", () => {
    const license = signLicense(KEYS.privateKeyB64, PC, codeTag(KEYS.privateKeyB64, "KINE-7K3P-9QXA"), 1_800_000_000);
    const [, , sig] = license.split(".");
    const otherPayload = Buffer.from(licensePayload(OTRA_PC, codeTag(KEYS.privateKeyB64, "KINE-7K3P-9QXA"), 1_800_000_000)).toString("base64url");
    assert.ok(!verifyLicense(KEYS.publicKeyB64, `K1.${otherPayload}.${sig}`, OTRA_PC));
    assert.equal(readLicense(KEYS.privateKeyB64, `K1.${otherPayload}.${sig}`), null);
    assert.equal(readLicense(KEYS.privateKeyB64, "K1.basura.basura"), null);
    assert.equal(readLicense(KEYS.privateKeyB64, `R1.${otherPayload}.${sig}`), null, "licencia de Rodalia");
    assert.equal(readLicense(KEYS.privateKeyB64, undefined), null);
  });
});

describe("instalar", () => {
  test("con un código válido da un link que vence en media hora", async () => {
    const { store, code } = await storeWithCode(2);
    const res = await checkForDownload(store, SECRET, code.toLowerCase(), T0);
    assert.ok(res.ok);
    assert.equal(res.name, "Kinesiología Centro");
    const ok = await authorizeDownload(store, SECRET, res.token, T0 + 60_000);
    assert.ok(ok.ok);
    const late = await authorizeDownload(store, SECRET, res.token, T0 + (DOWNLOAD_TOKEN_SEC + 1) * 1000);
    assert.ok(!late.ok);
    assert.equal((await store.get(code))?.downloads, 1);
  });

  test("código inexistente o suspendido: no hay descarga", async () => {
    const { store, code } = await storeWithCode(1);
    assert.equal((await checkForDownload(store, SECRET, "KINE-AAAA-AAAA", T0)).ok, false);
    const ready = await checkForDownload(store, SECRET, code, T0);
    assert.ok(ready.ok);
    await changeCode(store, { codigo: code, accion: "suspender" }, T0);
    assert.equal((await checkForDownload(store, SECRET, code, T0)).ok, false);
    assert.equal((await authorizeDownload(store, SECRET, ready.token, T0)).ok, false, "el link de antes tampoco sirve");
  });

  test("tope de descargas por código", async () => {
    const { store, code } = await storeWithCode(1);
    const ready = await checkForDownload(store, SECRET, code, T0);
    assert.ok(ready.ok);
    for (let i = 0; i < MAX_DOWNLOADS_PER_CODE; i++) assert.ok((await authorizeDownload(store, SECRET, ready.token, T0)).ok);
    const res = await authorizeDownload(store, SECRET, ready.token, T0);
    assert.ok(!res.ok);
    assert.equal(res.status, 429);
  });
});

describe("activar", () => {
  test("ocupa un lugar por equipo y la licencia es para ese equipo", async () => {
    const { store, code } = await storeWithCode(2);
    const a = await activate(store, code, PC, "pc");
    assert.ok(a.ok);
    assert.equal(a.fresh, true);
    assert.equal(a.used, 1);
    assert.ok(verifyLicense(KEYS.publicKeyB64, a.license, PC));
    const b = await activate(store, code, TABLET, "tablet");
    assert.ok(b.ok);
    assert.equal(b.used, 2);
    const rec = await store.get(code);
    assert.deepEqual(rec?.devices.map((d) => [d.id, d.tipo]), [[PC, "pc"], [TABLET, "tablet"]]);
  });

  test("el mismo equipo de nuevo no ocupa otro lugar; si no hay lugar, avisa", async () => {
    const { store, code } = await storeWithCode(1);
    assert.ok((await activate(store, code, PC)).ok);
    const again = await activate(store, code, PC);
    assert.ok(again.ok);
    assert.equal(again.fresh, false);
    const full = await activate(store, code, OTRA_PC);
    assert.ok(!full.ok);
    assert.equal(full.status, 409);
    assert.match(full.error, /1 equipo/);
  });

  test("liberar un equipo deja lugar para otro", async () => {
    const { store, code } = await storeWithCode(1);
    assert.ok((await activate(store, code, PC)).ok);
    assert.ok((await changeCode(store, { codigo: code, accion: "liberar", dispositivo: formatDevice(PC) }, T0)).ok);
    assert.ok((await activate(store, code, OTRA_PC)).ok);
  });

  test("datos que faltan o están mal", async () => {
    const { store, code } = await storeWithCode(1);
    assert.equal((await activateDevice(store, KEYS.privateKeyB64, { code, device: "xyz", tipo: "pc", model: "" }, T0)).ok, false);
    assert.equal((await activateDevice(store, KEYS.privateKeyB64, { code, device: PC, tipo: "heladera", model: "" }, T0)).ok, false);
    assert.equal((await activateDevice(store, KEYS.privateKeyB64, { code: "KINE-AAAA-AAAA", device: PC, tipo: "pc", model: "" }, T0)).ok, false);
  });

  test("un código suspendido no activa equipos nuevos", async () => {
    const { store, code } = await storeWithCode(2);
    await changeCode(store, { codigo: code, accion: "suspender" }, T0);
    const res = await activate(store, code, PC);
    assert.ok(!res.ok);
    assert.equal(res.status, 403);
  });
});

/** Pregunta el estado y comprueba que la respuesta venga firmada por la web, para ese equipo y esa hora. */
async function estado(store: MemoryCodeStore, license: string, at: number, device = PC): Promise<string> {
  const res = await checkStatus(store, KEYS.privateKeyB64, license, at);
  assert.ok(res.ok);
  const firmado = readStatus(KEYS.publicKeyB64, res.signed);
  assert.ok(firmado, "respuesta firmada");
  assert.deepEqual(firmado, { device, estado: res.estado, issuedAt: Math.floor(at / 1000) });
  assert.equal(readStatus(generateLicenseKeys().publicKeyB64, res.signed), null, "con otra clave no vale");
  return res.estado;
}

describe("estado (lo pregunta Kine con internet)", () => {
  test("activo, y el panel ve cuándo se usó por última vez", async () => {
    const { store, code } = await storeWithCode(2);
    const a = await activate(store, code, PC);
    assert.ok(a.ok);
    const later = T0 + 3 * 24 * 3600 * 1000;
    assert.equal(await estado(store, a.license, later), "activo");
    assert.equal((await store.get(code))?.devices[0].visto, later);
  });

  test("suspender lo bloquea y reactivar lo vuelve a habilitar", async () => {
    const { store, code } = await storeWithCode(1);
    const a = await activate(store, code, PC);
    assert.ok(a.ok);
    const susp = await changeCode(store, { codigo: code, accion: "suspender" }, T0 + 1000);
    assert.ok(susp.ok);
    assert.equal(susp.record.suspendedAt, T0 + 1000);
    assert.equal(await estado(store, a.license, T0 + 2000), "suspendido");
    assert.equal((await store.get(code))?.devices[0].visto, T0 + 2000, "igual se ve que lo siguen usando");
    const react = await changeCode(store, { codigo: code, accion: "reactivar" }, T0 + 3000);
    assert.ok(react.ok);
    assert.equal(react.record.suspendedAt, 0);
    assert.equal(await estado(store, a.license, T0 + 4000), "activo");
  });

  test("un equipo liberado tiene que activarse de nuevo", async () => {
    const { store, code } = await storeWithCode(1);
    const a = await activate(store, code, PC);
    assert.ok(a.ok);
    await changeCode(store, { codigo: code, accion: "liberar", dispositivo: PC }, T0);
    assert.equal(await estado(store, a.license, T0), "liberado");
  });

  test("licencia inventada o de otro lado: no vale; de un código que no está: no cambia nada", async () => {
    const { store } = await storeWithCode(1);
    assert.equal((await checkStatus(store, KEYS.privateKeyB64, "K1.x.y", T0)).ok, false);
    const foreign = signLicense(generateLicenseKeys().privateKeyB64, PC, codeTag(KEYS.privateKeyB64, "KINE-7K3P-9QXA"), 1);
    assert.equal((await checkStatus(store, KEYS.privateKeyB64, foreign, T0)).ok, false);
    const orphan = signLicense(KEYS.privateKeyB64, PC, codeTag(KEYS.privateKeyB64, "KINE-ZZZZ-ZZZZ"), 1);
    assert.equal(await estado(store, orphan, T0), "desconocido");
  });
});

describe("panel", () => {
  test("la sesión vale 30 días y se corta si cambia la clave", () => {
    const token = newPanelSession(SECRET, "Clave-Del-Panel-123", T0);
    assert.ok(isPanelSession(SECRET, "Clave-Del-Panel-123", token, T0 + 1000));
    assert.ok(!isPanelSession(SECRET, "Clave-Nueva-456789", token, T0 + 1000), "cambió la clave");
    assert.ok(!isPanelSession(SECRET, "Clave-Del-Panel-123", token, T0 + (PANEL_SESSION_SEC + 1) * 1000), "venció");
    assert.ok(!isPanelSession(SECRET, "Clave-Del-Panel-123", "basura", T0));
  });

  test("crear: pide nombre y cantidad válida", async () => {
    const store = new MemoryCodeStore(() => T0);
    assert.equal((await createForBuyer(store, KEYS.privateKeyB64, { name: "", equipos: 1, note: "" }, T0)).ok, false);
    assert.equal((await createForBuyer(store, KEYS.privateKeyB64, { name: "Kine", equipos: 0, note: "" }, T0)).ok, false);
    const ok = await createForBuyer(store, KEYS.privateKeyB64, { name: "  Kine  Sur ", equipos: "3", note: "pagó marzo" }, T0);
    assert.ok(ok.ok);
    assert.equal(ok.record.name, "Kine Sur");
    assert.equal(ok.record.equipos, 3);
    assert.equal(ok.record.status, "activo");
    assert.equal(await store.codeForTag(codeTag(KEYS.privateKeyB64, ok.record.code)), ok.record.code);
  });

  test("no se puede bajar la cantidad por debajo de los equipos activados", async () => {
    const { store, code } = await storeWithCode(2);
    await activate(store, code, PC);
    await activate(store, code, TABLET, "tablet");
    assert.equal((await changeCode(store, { codigo: code, accion: "equipos", equipos: 1 }, T0)).ok, false);
    const up = await changeCode(store, { codigo: code, accion: "equipos", equipos: 4 }, T0);
    assert.ok(up.ok);
    assert.equal(up.record.equipos, 4);
  });

  test("editar nombre y nota; acción desconocida", async () => {
    const { store, code } = await storeWithCode(1);
    const ed = await changeCode(store, { codigo: code, accion: "editar", nombre: "Kine Norte", nota: "nuevo dueño" }, T0);
    assert.ok(ed.ok);
    assert.equal(ed.record.name, "Kine Norte");
    assert.equal((await changeCode(store, { codigo: code, accion: "borrar" }, T0)).ok, false);
  });

  test("frena a quien prueba muchas veces", async () => {
    const store = new MemoryCodeStore(() => T0);
    for (let i = 0; i < LIMITS.login.max; i++) assert.equal(await tooManyAttempts(store, "login", "1.2.3.4"), false);
    assert.equal(await tooManyAttempts(store, "login", "1.2.3.4"), true);
    assert.equal(await tooManyAttempts(store, "login", "5.6.7.8"), false, "otra IP");
  });
});

describe("instaladores", () => {
  test("pathname de cada instalador y solo esos se aceptan", () => {
    const at = new Date(Date.UTC(2026, 10, 28, 17, 52, 10));
    assert.equal(newPathname("pc", at), "kine/pc/20261128-175210/NexusKine-Setup.exe");
    assert.equal(newPathname("tablet", at), "kine/tablet/20261128-175210/NexusKine-Tablet.apk");
    assert.equal(tipoOfPathname("kine/pc/20261128-175210/NexusKine-Setup.exe"), "pc");
    assert.equal(tipoOfPathname("kine/tablet/20261128-175210/NexusKine-Setup.exe"), null, "archivo de otro tipo");
    assert.equal(tipoOfPathname("kine/pc/../../otra-cosa.exe"), null);
    assert.equal(tipoOfPathname("rodalia/Rodalia.apk"), null);
  });

  test("publicar una versión devuelve la anterior para borrarla", async () => {
    const store = new MemoryCodeStore(() => T0);
    const v1 = await publishVersion(store, { pathname: "kine/pc/20261128-175210/NexusKine-Setup.exe", size: 38_000_000 }, T0);
    assert.ok(v1.ok);
    assert.equal(v1.previous, null);
    const v2 = await publishVersion(store, { pathname: "kine/pc/20261201-090000/NexusKine-Setup.exe", size: 39_000_000 }, T0 + 1000);
    assert.ok(v2.ok);
    assert.equal(v2.previous?.pathname, "kine/pc/20261128-175210/NexusKine-Setup.exe");
    assert.equal((await store.getVersion("pc"))?.size, 39_000_000);
    assert.equal(await store.getVersion("tablet"), null);
    assert.equal((await publishVersion(store, { pathname: "kine/pc/x/NexusKine-Setup.exe", size: 1 }, T0)).ok, false);
  });
});

/** Imita al cliente de Upstash con automaticDeserialization: false: HGETALL llega como lista plana. */
function fakeUpstash(hashes: Record<string, string[]>, index: string[] = []): Redis {
  const hgetall = async (key: string): Promise<string[]> => hashes[key] ?? [];
  return {
    hgetall,
    zrange: async () => index,
    pipeline() {
      const pending: Promise<string[]>[] = [];
      const p = {
        hgetall(key: string) {
          pending.push(hgetall(key));
          return p;
        },
        exec: () => Promise.all(pending),
      };
      return p;
    },
  } as unknown as Redis;
}

describe("Upstash Redis (producción)", () => {
  test("lee el instalador publicado aunque HGETALL llegue como lista plana", async () => {
    const setup = "kine/pc/20261129-094113/NexusKine-Setup.exe";
    const store = new RedisCodeStore(fakeUpstash({
      "kine:version:pc": ["pathname", setup, "size", "39589534", "uploadedAt", "1795945283864"],
    }));
    assert.deepEqual(await store.getVersion("pc"), { tipo: "pc", pathname: setup, size: 39589534, uploadedAt: 1795945283864 });
    assert.equal(await store.getVersion("tablet"), null, "todavía no se subió");
  });

  test("lee el cliente, sus equipos y cuándo los usó, sin convertir los textos", async () => {
    const code = "KINE-7K3P-9QXA";
    const store = new RedisCodeStore(fakeUpstash({
      [`kine:c:${code}`]: [
        "name", "Kine Centro", "note", "0800", "equipos", "2", "status", "suspendido",
        "createdAt", "1000", "suspendedAt", "2000", "downloads", "3",
      ],
      [`kine:c:${code}:d`]: [PC, JSON.stringify({ tipo: "pc", modelo: "PC-RECEPCION", at: 1500 })],
      [`kine:c:${code}:v`]: [PC, "5000"],
    }, [code]));
    const esperado = {
      code, name: "Kine Centro", note: "0800", equipos: 2, status: "suspendido", createdAt: 1000, suspendedAt: 2000, downloads: 3,
      devices: [{ id: PC, tipo: "pc", modelo: "PC-RECEPCION", at: 1500, visto: 5000 }],
    };
    assert.deepEqual(await store.get(code), esperado);
    assert.deepEqual(await store.list(), [esperado]);
    assert.equal(await store.get("KINE-2222-2222"), null, "no existe");
  });
});
