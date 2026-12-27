import { isValidPhoneNumber } from "libphonenumber-js";
import { Resend } from "resend";

const adSpendOptions = ["$600—1.5k", "$1.5k—3k", "$3k—5k", "$5k—7k", "$7k+"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const whatsapp =
    typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";
  const adSpend = typeof body.adSpend === "string" ? body.adSpend : "";

  if (
    !name ||
    name.length > 100 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    !website ||
    website.length > 300 ||
    !isValidPhoneNumber(whatsapp) ||
    !adSpendOptions.includes(adSpend)
  ) {
    return Response.json(
      { error: "Please check your details and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;

  if (!apiKey || !from || !to) {
    console.error(
      "Growth diagnostic email configuration is incomplete. Set RESEND_API_KEY, RESEND_FROM_EMAIL, and RESEND_TO_EMAIL.",
    );
    return Response.json(
      { error: "Email service is not configured. Please try again later." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const adminEmail = resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: "New Growth Diagnostic request",
    text: [
      "New Growth Diagnostic request",
      "",
      `Name: ${name}`,
      `WhatsApp: ${whatsapp}`,
      `Work email: ${email}`,
      `Brand / website: ${website}`,
      `Monthly ad spend: ${adSpend}`,
    ].join("\n"),
  });
  const confirmationEmail = resend.emails.send({
    from,
    to: email,
    subject: "We received your Growth Diagnostic request",
    text: [
      `Hi ${name},`,
      "",
      "Thanks for requesting a Growth Diagnostic. We have received your details and will be in touch about the next steps.",
      "",
      "DigitalXAbhi",
    ].join("\n"),
  });

  const [adminResult, confirmationResult] = await Promise.allSettled([
    adminEmail,
    confirmationEmail,
  ]);
  const adminError =
    adminResult.status === "rejected"
      ? adminResult.reason
      : adminResult.value.error;
  const confirmationError =
    confirmationResult.status === "rejected"
      ? confirmationResult.reason
      : confirmationResult.value.error;

  if (adminError) {
    console.error(
      "Resend could not deliver the growth diagnostic lead email.",
      adminError,
    );
    if (
      adminError.name === "validation_error" &&
      /domain is not verified/i.test(adminError.message || "")
    ) {
      return Response.json(
        {
          error:
            "Resend rejected the sender address. Verify a domain in Resend and use an address from that domain as RESEND_FROM_EMAIL.",
        },
        { status: 502 },
      );
    }

    return Response.json(
      { error: "Unable to send your request right now. Please try again." },
      { status: 502 },
    );
  }

  if (confirmationError) {
    console.error(
      "Resend could not deliver the customer confirmation email.",
      confirmationError,
    );
    return Response.json({
      message:
        "Your request was sent, but we couldn't send a confirmation email.",
    });
  }

  return Response.json({
    message:
      "Thanks! Your request was sent, and a confirmation email is on its way.",
  });
}
