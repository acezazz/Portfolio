const recipient = "acesabando112@gmail.com";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Invalid request." }, { status: 415 });
  }

  const body = await request.text();
  if (body.length > 12000) return Response.json({ error: "Message is too long." }, { status: 413 });

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const field = (key: string) => typeof data?.[key] === "string" ? data[key].trim() : "";
  const name = field("name");
  const email = field("email");
  const subject = field("subject");
  const message = field("message");
  if (!name || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !subject || subject.length > 150 || /[\r\n]/.test(subject) || !message || message.length > 5000) {
    return Response.json({ error: "Please check your name, email, subject, and message." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) {
    return Response.json({ error: "The form is unavailable. Please use the email link to contact me." }, { status: 503 });
  }

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [recipient], reply_to: email, subject, text: "From: " + name + " <" + email + ">\n\n" + message }),
      signal: AbortSignal.timeout(10000),
    });
    if (result.ok) return Response.json({ ok: true });
    console.error("Contact email provider returned status", result.status);
  } catch {
    console.error("Contact email provider request failed");
  }

  return Response.json({ error: "Could not send your message. Please try again or use the email link." }, { status: 502 });
}
