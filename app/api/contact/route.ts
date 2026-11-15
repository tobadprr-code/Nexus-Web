import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL } from "@/lib/constants";

export const runtime = "nodejs";

// --- Rate limiting (en memoria, por instancia serverless) ---
// Es un límite "best effort": las funciones serverless pueden levantar nuevas
// instancias, así que no garantiza un tope global. Para algo más estricto en
// producción con mucho tráfico, migrar a Upstash Redis o Vercel KV.
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  return timestamps.length > MAX_REQUESTS_PER_WINDOW;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidEmailOrPhone(value: string) {
  return isEmail(value) || /[\d+][\d\s()-]{6,}/.test(value);
}

/** Texto plano, recortado: evita saltos de línea raros en el asunto y mensajes gigantes. */
function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Demasiadas solicitudes. Probá de nuevo en un minuto." }, { status: 429 });
    }

    const body = await req.json();
    const { company_website, formRenderedAt } = body ?? {};
    const name = clean(body?.name, 120);
    const business = clean(body?.business, 160);
    const contact = clean(body?.contact, 160);
    const message = clean(body?.message, 4000);

    // Honeypot: una persona real nunca completa este campo oculto. Si viene con
    // valor, respondemos "ok" en silencio para que el bot no aprenda nada.
    if (company_website) {
      return NextResponse.json({ ok: true });
    }

    // Time-trap: una persona tarda al menos un par de segundos en completar el
    // formulario. Algo más rápido es casi seguro un bot.
    if (typeof formRenderedAt === "number" && Date.now() - formRenderedAt < 2000) {
      return NextResponse.json({ error: "El formulario se envió demasiado rápido." }, { status: 400 });
    }

    if (name.length < 2) {
      return NextResponse.json({ error: "Nombre inválido." }, { status: 400 });
    }
    if (!isValidEmailOrPhone(contact)) {
      return NextResponse.json({ error: "Ingresá un email o WhatsApp válido." }, { status: 400 });
    }
    if (message.length < 5) {
      return NextResponse.json({ error: "Contanos un poco más." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY no configurada. Agregala como variable de entorno para enviar emails reales.");
      return NextResponse.json({ error: "El envío de emails no está configurado todavía." }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const subjectLine = `Nuevo contacto de ${name}${business ? ` · ${business}` : ""}`.replace(/[\r\n]+/g, " ");

    const { error } = await resend.emails.send({
      from: "NEXUS Dev <onboarding@resend.dev>",
      to: EMAIL,
      replyTo: isEmail(contact) ? contact : undefined,
      subject: subjectLine,
      text: [`Nombre: ${name}`, business ? `Negocio: ${business}` : null, `Contacto: ${contact}`, "", message]
        .filter((line) => line !== null)
        .join("\n"),
    });

    // Resend no lanza excepción cuando falla: devuelve { error }. Sin este
    // chequeo el formulario mostraba "enviado" aunque el mail nunca saliera.
    if (error) {
      console.error("Resend rechazó el envío:", error);
      return NextResponse.json({ error: "No pudimos enviar el mensaje." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error enviando el formulario de contacto:", err);
    return NextResponse.json({ error: "No pudimos enviar el mensaje." }, { status: 500 });
  }
}
