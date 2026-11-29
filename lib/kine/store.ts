import { Redis } from "@upstash/redis";
import type { Tipo } from "./codes.ts";

export type CodeStatus = "activo" | "suspendido";

/** Una compu o tablet que activó Nexus Kine con el código. [id] es la clave del equipo. */
export interface Equipo {
  id: string;
  tipo: Tipo;
  modelo: string;
  /** Cuándo se activó (ms). */
  at: number;
  /** La última vez que el sistema se abrió con internet en ese equipo (ms; 0 si nunca). */
  visto: number;
}

export interface CodeRecord {
  code: string;
  /** Consultorio o persona que lo contrató. */
  name: string;
  note: string;
  /** Cuántos equipos (compus y tablets) puede activar. */
  equipos: number;
  status: CodeStatus;
  createdAt: number;
  /** Cuándo se suspendió (0 si está activo). */
  suspendedAt: number;
  downloads: number;
  devices: Equipo[];
}

export interface NewCode {
  code: string;
  /** Etiqueta del código que va en las licencias (ver codeTag). */
  tag: string;
  name: string;
  note: string;
  equipos: number;
  createdAt: number;
}

export type CodePatch = Partial<Pick<CodeRecord, "equipos" | "status" | "name" | "note" | "suspendedAt">>;

/** "nuevo": ocupó un lugar; "ya-estaba": ese equipo ya estaba activado (no ocupa otro). */
export type ActivateOutcome = "nuevo" | "ya-estaba" | "lleno" | "suspendido" | "no-existe";

/** El instalador que se baja hoy para cada tipo de equipo (guardado en Vercel Blob). */
export interface Version {
  tipo: Tipo;
  pathname: string;
  size: number;
  uploadedAt: number;
}

/** Dónde se guardan los códigos (Upstash Redis en Vercel; en memoria para probar en la compu). */
export interface CodeStore {
  list(): Promise<CodeRecord[]>;
  get(code: string): Promise<CodeRecord | null>;
  /** false si ese código (o su etiqueta) ya existía. */
  create(input: NewCode): Promise<boolean>;
  update(code: string, patch: CodePatch): Promise<CodeRecord | null>;
  /** Activa el equipo si hay lugar, todo de una (dos equipos no pueden ocupar el último lugar a la vez). */
  activate(code: string, device: Omit<Equipo, "visto">): Promise<ActivateOutcome>;
  /** Libera el lugar de un equipo (por ejemplo, si cambió de compu). */
  release(code: string, deviceId: string): Promise<boolean>;
  /** Anota que el equipo se usó; false si ese equipo ya no está activado con ese código. */
  touch(code: string, deviceId: string, nowMs: number): Promise<boolean>;
  /** El código de una etiqueta de licencia, o null. */
  codeForTag(tag: string): Promise<string | null>;
  /** Suma una descarga si no llegó a [max]; devuelve cuántas van, -1 si el código no existe y -2 si ya llegó al tope. */
  countDownload(code: string, max: number): Promise<number>;
  /** Suma un intento en una ventana de [windowSec] segundos y devuelve cuántos van (para frenar adivinadores). */
  hit(key: string, windowSec: number): Promise<number>;
  getVersion(tipo: Tipo): Promise<Version | null>;
  setVersion(version: Version): Promise<void>;
}

// ---------------------------------------------------------------- en memoria (solo para probar)

interface MemoryEntry {
  record: Omit<CodeRecord, "devices">;
  devices: Map<string, Equipo>;
}

export class MemoryCodeStore implements CodeStore {
  private readonly codes = new Map<string, MemoryEntry>();
  private readonly tags = new Map<string, string>();
  private readonly hits = new Map<string, { count: number; until: number }>();
  private readonly versions = new Map<Tipo, Version>();
  private readonly now: () => number;

  constructor(now: () => number = Date.now) {
    this.now = now;
  }

  private toRecord(e: MemoryEntry): CodeRecord {
    return { ...e.record, devices: [...e.devices.values()].map((d) => ({ ...d })).sort((a, b) => a.at - b.at) };
  }

  async list(): Promise<CodeRecord[]> {
    return [...this.codes.values()].map((e) => this.toRecord(e)).sort((a, b) => b.createdAt - a.createdAt);
  }

  async get(code: string): Promise<CodeRecord | null> {
    const e = this.codes.get(code);
    return e ? this.toRecord(e) : null;
  }

  async create(input: NewCode): Promise<boolean> {
    if (this.codes.has(input.code) || this.tags.has(input.tag)) return false;
    const { tag, ...rest } = input;
    this.codes.set(input.code, { record: { ...rest, status: "activo", suspendedAt: 0, downloads: 0 }, devices: new Map() });
    this.tags.set(tag, input.code);
    return true;
  }

  async update(code: string, patch: CodePatch): Promise<CodeRecord | null> {
    const e = this.codes.get(code);
    if (!e) return null;
    e.record = { ...e.record, ...patch };
    return this.toRecord(e);
  }

  async activate(code: string, device: Omit<Equipo, "visto">): Promise<ActivateOutcome> {
    const e = this.codes.get(code);
    if (!e) return "no-existe";
    if (e.record.status !== "activo") return "suspendido";
    if (e.devices.has(device.id)) return "ya-estaba";
    if (e.devices.size >= e.record.equipos) return "lleno";
    e.devices.set(device.id, { ...device, visto: 0 });
    return "nuevo";
  }

  async release(code: string, deviceId: string): Promise<boolean> {
    return this.codes.get(code)?.devices.delete(deviceId) ?? false;
  }

  async touch(code: string, deviceId: string, nowMs: number): Promise<boolean> {
    const device = this.codes.get(code)?.devices.get(deviceId);
    if (!device) return false;
    device.visto = nowMs;
    return true;
  }

  async codeForTag(tag: string): Promise<string | null> {
    return this.tags.get(tag) ?? null;
  }

  async countDownload(code: string, max: number): Promise<number> {
    const e = this.codes.get(code);
    if (!e) return -1;
    if (e.record.downloads >= max) return -2;
    e.record = { ...e.record, downloads: e.record.downloads + 1 };
    return e.record.downloads;
  }

  async hit(key: string, windowSec: number): Promise<number> {
    const t = this.now();
    const cur = this.hits.get(key);
    const next = cur && cur.until > t ? { count: cur.count + 1, until: cur.until } : { count: 1, until: t + windowSec * 1000 };
    this.hits.set(key, next);
    return next.count;
  }

  async getVersion(tipo: Tipo): Promise<Version | null> {
    const v = this.versions.get(tipo);
    return v ? { ...v } : null;
  }

  async setVersion(version: Version): Promise<void> {
    this.versions.set(version.tipo, { ...version });
  }
}

// ---------------------------------------------------------------- Upstash Redis (producción)

const PREFIX = "kine";
const codeKey = (code: string): string => `${PREFIX}:c:${code}`;
const devicesKey = (code: string): string => `${PREFIX}:c:${code}:d`;
const seenKey = (code: string): string => `${PREFIX}:c:${code}:v`;
const tagKey = (tag: string): string => `${PREFIX}:t:${tag}`;
const versionKey = (tipo: Tipo): string => `${PREFIX}:version:${tipo}`;
const INDEX_KEY = `${PREFIX}:codigos`;

const CREATE_SCRIPT = `
if redis.call('EXISTS', KEYS[1]) == 1 then return 0 end
if redis.call('EXISTS', KEYS[3]) == 1 then return 0 end
redis.call('HSET', KEYS[1], 'name', ARGV[2], 'note', ARGV[3], 'equipos', ARGV[4], 'status', 'activo', 'createdAt', ARGV[5], 'suspendedAt', '0', 'downloads', '0')
redis.call('ZADD', KEYS[2], ARGV[5], ARGV[1])
redis.call('SET', KEYS[3], ARGV[1])
return 1`;

const ACTIVATE_SCRIPT = `
if redis.call('EXISTS', KEYS[1]) == 0 then return 'no-existe' end
if redis.call('HGET', KEYS[1], 'status') ~= 'activo' then return 'suspendido' end
if redis.call('HEXISTS', KEYS[2], ARGV[1]) == 1 then return 'ya-estaba' end
local equipos = tonumber(redis.call('HGET', KEYS[1], 'equipos'))
if redis.call('HLEN', KEYS[2]) >= equipos then return 'lleno' end
redis.call('HSET', KEYS[2], ARGV[1], ARGV[2])
return 'nuevo'`;

const UPDATE_SCRIPT = `
if redis.call('EXISTS', KEYS[1]) == 0 then return 0 end
for i = 1, #ARGV, 2 do redis.call('HSET', KEYS[1], ARGV[i], ARGV[i + 1]) end
return 1`;

const TOUCH_SCRIPT = `
if redis.call('HEXISTS', KEYS[1], ARGV[1]) == 0 then return 0 end
redis.call('HSET', KEYS[2], ARGV[1], ARGV[2])
return 1`;

const DOWNLOAD_SCRIPT = `
if redis.call('EXISTS', KEYS[1]) == 0 then return -1 end
if tonumber(redis.call('HGET', KEYS[1], 'downloads') or '0') >= tonumber(ARGV[1]) then return -2 end
return redis.call('HINCRBY', KEYS[1], 'downloads', 1)`;

const HIT_SCRIPT = `
local n = redis.call('INCR', KEYS[1])
if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
return n`;

type RawHash = Record<string, string> | null;

/**
 * El cliente va con automaticDeserialization: false (así un texto como "0800" no se vuelve un número), y
 * con eso HGETALL llega como lista plana [campo, valor, campo, valor…]. La pasa a objeto; null si no existe.
 */
function toHash(raw: unknown): RawHash {
  const pairs: [string, unknown][] = Array.isArray(raw)
    ? Array.from({ length: Math.floor(raw.length / 2) }, (_, i): [string, unknown] => [String(raw[i * 2]), raw[i * 2 + 1]])
    : raw && typeof raw === "object" ? Object.entries(raw) : [];
  if (pairs.length === 0) return null;
  return Object.fromEntries(pairs.map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
}

function parseDevices(raw: RawHash, seen: RawHash): Equipo[] {
  if (!raw) return [];
  return Object.entries(raw)
    .map(([id, json]): Equipo => {
      const visto = Number(seen?.[id]) || 0;
      try {
        const d = JSON.parse(json) as { tipo?: unknown; modelo?: unknown; at?: unknown };
        return {
          id,
          tipo: d.tipo === "tablet" ? "tablet" : "pc",
          modelo: typeof d.modelo === "string" ? d.modelo : "",
          at: typeof d.at === "number" ? d.at : 0,
          visto,
        };
      } catch {
        return { id, tipo: "pc", modelo: "", at: 0, visto };
      }
    })
    .sort((a, b) => a.at - b.at);
}

function parseRecord(code: string, raw: RawHash, devices: RawHash, seen: RawHash): CodeRecord | null {
  if (!raw) return null;
  return {
    code,
    name: raw.name ?? "",
    note: raw.note ?? "",
    equipos: Number(raw.equipos) || 1,
    status: raw.status === "suspendido" ? "suspendido" : "activo",
    createdAt: Number(raw.createdAt) || 0,
    suspendedAt: Number(raw.suspendedAt) || 0,
    downloads: Number(raw.downloads) || 0,
    devices: parseDevices(devices, seen),
  };
}

export class RedisCodeStore implements CodeStore {
  private readonly redis: Redis;

  constructor(redis: Redis) {
    this.redis = redis;
  }

  async list(): Promise<CodeRecord[]> {
    const codes = await this.redis.zrange<string[]>(INDEX_KEY, 0, -1, { rev: true });
    if (codes.length === 0) return [];
    const p = this.redis.pipeline();
    for (const c of codes) {
      p.hgetall(codeKey(c));
      p.hgetall(devicesKey(c));
      p.hgetall(seenKey(c));
    }
    const res = ((await p.exec()) as unknown[]).map((r) => toHash(r));
    return codes
      .map((c, i) => parseRecord(c, res[i * 3], res[i * 3 + 1], res[i * 3 + 2]))
      .filter((r): r is CodeRecord => r !== null);
  }

  async get(code: string): Promise<CodeRecord | null> {
    const p = this.redis.pipeline();
    p.hgetall(codeKey(code));
    p.hgetall(devicesKey(code));
    p.hgetall(seenKey(code));
    const [raw, devices, seen] = ((await p.exec()) as unknown[]).map((r) => toHash(r));
    return parseRecord(code, raw, devices, seen);
  }

  async create(input: NewCode): Promise<boolean> {
    const ok = await this.redis.eval(CREATE_SCRIPT, [codeKey(input.code), INDEX_KEY, tagKey(input.tag)], [
      input.code, input.name, input.note, String(input.equipos), String(input.createdAt),
    ]);
    return Number(ok) === 1;
  }

  async update(code: string, patch: CodePatch): Promise<CodeRecord | null> {
    const args: string[] = [];
    for (const [k, v] of Object.entries(patch)) if (v !== undefined) args.push(k, String(v));
    if (args.length > 0) {
      const ok = await this.redis.eval(UPDATE_SCRIPT, [codeKey(code)], args);
      if (Number(ok) !== 1) return null;
    }
    return this.get(code);
  }

  async activate(code: string, device: Omit<Equipo, "visto">): Promise<ActivateOutcome> {
    const out = await this.redis.eval(ACTIVATE_SCRIPT, [codeKey(code), devicesKey(code)], [
      device.id, JSON.stringify({ tipo: device.tipo, modelo: device.modelo, at: device.at }),
    ]);
    return String(out) as ActivateOutcome;
  }

  async release(code: string, deviceId: string): Promise<boolean> {
    const p = this.redis.pipeline();
    p.hdel(devicesKey(code), deviceId);
    p.hdel(seenKey(code), deviceId);
    const [removed] = (await p.exec()) as number[];
    return removed === 1;
  }

  async touch(code: string, deviceId: string, nowMs: number): Promise<boolean> {
    const out = await this.redis.eval(TOUCH_SCRIPT, [devicesKey(code), seenKey(code)], [deviceId, String(nowMs)]);
    return Number(out) === 1;
  }

  async codeForTag(tag: string): Promise<string | null> {
    const code = await this.redis.get<string>(tagKey(tag));
    return typeof code === "string" && code.length > 0 ? code : null;
  }

  async countDownload(code: string, max: number): Promise<number> {
    return Number(await this.redis.eval(DOWNLOAD_SCRIPT, [codeKey(code)], [String(max)]));
  }

  async hit(key: string, windowSec: number): Promise<number> {
    return Number(await this.redis.eval(HIT_SCRIPT, [`${PREFIX}:rl:${key}`], [String(windowSec)]));
  }

  async getVersion(tipo: Tipo): Promise<Version | null> {
    const raw = toHash(await this.redis.hgetall(versionKey(tipo)));
    if (!raw?.pathname) return null;
    return { tipo, pathname: raw.pathname, size: Number(raw.size) || 0, uploadedAt: Number(raw.uploadedAt) || 0 };
  }

  async setVersion(version: Version): Promise<void> {
    await this.redis.hset(versionKey(version.tipo), {
      pathname: version.pathname,
      size: String(version.size),
      uploadedAt: String(version.uploadedAt),
    });
  }
}

// ---------------------------------------------------------------- cuál usar

const globalStore = globalThis as unknown as { __kineMemoryStore?: MemoryCodeStore };

/**
 * Upstash Redis si Vercel le pasó las variables; en la compu (desarrollo) una base en memoria.
 * En producción sin base, null: las páginas avisan que falta configurarla.
 */
export function getStore(env: NodeJS.ProcessEnv = process.env): CodeStore | null {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return new RedisCodeStore(new Redis({ url, token, automaticDeserialization: false }));
  if (env.NODE_ENV === "production") return null;
  globalStore.__kineMemoryStore ??= new MemoryCodeStore();
  return globalStore.__kineMemoryStore;
}
