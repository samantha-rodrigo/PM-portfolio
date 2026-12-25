// POST /api/submit
// Guarda una evaluación de onboarding en Supabase y envía el PDF por correo.
// Variables de entorno (configurar en Vercel, nunca en el HTML):
//   SUPABASE_URL          https://TU-PROYECTO.supabase.co
//   SUPABASE_SERVICE_KEY  service_role key de Supabase (secreta)
//   RESEND_API_KEY        API key de Resend (secreta)
//   FROM_EMAIL            ej: "Samantha <reportes@samantharodrigo.com>"

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_PDF_BYTES = 2 * 1024 * 1024;

type Body = {
  contact?: Record<string, unknown>;
  evaluation?: {
    total?: unknown;
    areas?: unknown;
    scores?: unknown;
    steps?: unknown;
    fields?: unknown;
    gapIds?: unknown;
    strengthIds?: unknown;
  };
  consent?: unknown;
  website?: unknown;
  pdfBase64?: unknown;
};

const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const isNum = (n: unknown, min: number, max: number): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= min && n <= max;
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] as string);

function json(data: unknown, status = 200) {
  return Response.json(data, { status });
}

function emailHtml(name: string, product: string, total: number) {
  return `
    <div style="font-family:system-ui,Segoe UI,Roboto,Arial,sans-serif;color:#1c1c1a;line-height:1.55;max-width:560px">
      <p>Hola ${esc(name)},</p>
      <p>Adjunto está el reporte de la evaluación de onboarding de <strong>${esc(product)}</strong>, con un puntaje de <strong>${total}/100</strong>, los hallazgos por dimensión y las recomendaciones priorizadas.</p>
      <p>Si quieres revisar juntos alguna recomendación, responde a este correo.</p>
      <p style="color:#6a6a64;font-size:13px">Recibes este correo porque aceptaste que usemos tus datos para enviarte el reporte. Si quieres que borremos tus datos, responde a este correo.</p>
    </div>`;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return json({ error: "Solicitud inválida." }, 400);
  }

  // Honeypot: los bots suelen llenar este campo.
  if (body.website) return json({ ok: true });

  const contact = body.contact ?? {};
  const name = clean(contact.name, 120);
  const email = clean(contact.email, 200);
  const company = clean(contact.company, 120);
  const role = clean(contact.role, 120);
  const product = clean(contact.product, 120);
  const segment = clean(contact.segment, 160);
  const url = clean(contact.url, 300);

  if (!name) return json({ error: "Falta tu nombre." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "El correo no es válido." }, 400);
  if (body.consent !== true) return json({ error: "Falta tu consentimiento para guardar tus datos." }, 400);
  if (!product) return json({ error: "Falta el nombre del producto." }, 400);

  const ev = body.evaluation ?? {};
  if (!isNum(ev.total, 0, 100)) return json({ error: "Puntaje inválido." }, 400);
  if (!ev.areas || typeof ev.areas !== "object") return json({ error: "Áreas inválidas." }, 400);
  if (!ev.scores || typeof ev.scores !== "object") return json({ error: "Calificaciones inválidas." }, 400);
  const steps = isNum(ev.steps, 0, 500) ? ev.steps : null;
  const fields = isNum(ev.fields, 0, 500) ? ev.fields : null;
  const total = Math.round(ev.total);

  const pdfBase64 = typeof body.pdfBase64 === "string" ? body.pdfBase64 : "";
  if (!pdfBase64) return json({ error: "Falta el PDF." }, 400);
  if (Buffer.byteLength(pdfBase64, "base64") > MAX_PDF_BYTES) {
    return json({ error: "El PDF es demasiado grande." }, 413);
  }

  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY;
  const RESEND_KEY = process.env.RESEND_API_KEY;
  const FROM = process.env.FROM_EMAIL;
  if (!SUPABASE_URL || !SUPABASE_KEY || !RESEND_KEY || !FROM) {
    return json({ error: "El servicio no está configurado todavía." }, 500);
  }

  // 1. Guardar en Supabase: este registro es el historial de quién la usó.
  const row = {
    name,
    email,
    company: company || null,
    role: role || null,
    product,
    segment: segment || null,
    url: url || null,
    steps,
    fields,
    total,
    areas: ev.areas,
    scores: ev.scores,
    gap_ids: Array.isArray(ev.gapIds) ? ev.gapIds.slice(0, 20) : [],
    strength_ids: Array.isArray(ev.strengthIds) ? ev.strengthIds.slice(0, 20) : [],
    consent: true,
    user_agent: clean(req.headers.get("user-agent"), 300),
    email_status: "pendiente",
  };

  let insertRes: Response;
  try {
    insertRes = await fetch(`${SUPABASE_URL}/rest/v1/evaluations`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(row),
      cache: "no-store",
    });
  } catch {
    return json({ error: "No pudimos guardar tu evaluación. Intenta de nuevo." }, 502);
  }
  if (!insertRes.ok) return json({ error: "No pudimos guardar tu evaluación. Intenta de nuevo." }, 502);

  const saved = (await insertRes.json().catch(() => [])) as { id?: string }[];
  const id = saved[0]?.id;

  // 2. Enviar el PDF por correo.
  const slug = product.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "producto";
  let emailStatus = "enviado";
  try {
    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [email],
        subject: `Tu reporte de onboarding: ${product} (${total}/100)`,
        html: emailHtml(name, product, total),
        attachments: [{ filename: `evaluacion-onboarding-${slug}.pdf`, content: pdfBase64 }],
      }),
      cache: "no-store",
    });
    if (!mailRes.ok) emailStatus = "error";
  } catch {
    emailStatus = "error";
  }

  // 3. Registrar si el correo salió.
  if (id) {
    fetch(`${SUPABASE_URL}/rest/v1/evaluations?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_status: emailStatus }),
      cache: "no-store",
    }).catch(() => {});
  }

  if (emailStatus === "error") {
    return json({
      ok: true,
      warning: "Guardamos tu evaluación, pero el correo no se pudo enviar. Descarga el PDF desde la página.",
    });
  }
  return json({ ok: true });
}
