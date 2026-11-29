import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/i18n";

interface LeadPayload {
  name?: string;
  contact?: string;
  projectType?: string;
  message?: string;
  locale?: string;
  website?: string; // honeypot
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadPayload;

    // Silent drop if honeypot is triggered by spam bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name || "").trim().slice(0, 120);
    const contact = (body.contact || "").trim().slice(0, 160);
    const projectType = (body.projectType || "Website").trim().slice(0, 120);
    const message = (body.message || "").trim().slice(0, 1500);
    const locale = (body.locale || "ru").trim().slice(0, 8);

    if (!name || !contact) {
      return NextResponse.json(
        { error: "Name and contact are required." },
        { status: 400 }
      );
    }

    const formattedText = [
      "🚀 Новая заявка с сайта Tolmas.dev",
      `👤 Имя: ${name}`,
      `📞 Контакт: ${contact}`,
      `🧩 Проект: ${projectType}`,
      `🌐 Язык: ${locale.toUpperCase()}`,
      message ? `📝 Комментарий:\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const telegramDirectUrl = `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(
      `Здравствуйте, Толмас! Меня зовут ${name} (${contact}). Интересует: ${projectType}.\n${message}`
    )}`;

    // 1. Optional instant Telegram Bot notification (set in .env.local)
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    let telegramSent = false;

    if (botToken && chatId) {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: formattedText,
          }),
        }
      );
      telegramSent = tgRes.ok;
    }

    // 2. Optional Web3Forms email delivery to tolmasofficial@gmail.com
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    let emailSent = false;

    if (web3FormsKey) {
      const emailRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Новая заявка Tolmas.dev: ${projectType} от ${name}`,
          from_name: name,
          message: formattedText,
        }),
      });
      emailSent = emailRes.ok;
    }

    return NextResponse.json({
      ok: true,
      delivered: { telegramSent, emailSent },
      telegramDirectUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process lead request." },
      { status: 500 }
    );
  }
}
