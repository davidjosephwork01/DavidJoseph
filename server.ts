import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const DEFAULT_TO_EMAIL = 'davidjoseph.work01@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function startServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const rawPhone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!rawName || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter your name (max 120 characters).' });
      return;
    }

    if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 200) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (rawPhone.length > 50) {
      res.status(400).json({ ok: false, error: 'Phone number is too long.' });
      return;
    }

    if (!rawMessage || rawMessage.length > 5000) {
      res.status(400).json({ ok: false, error: 'Please enter your message details (max 5000 characters).' });
      return;
    }

    const safeName = sanitizeHeaderValue(rawName);
    const safeReplyTo = sanitizeHeaderValue(rawEmail);
    const safePhone = sanitizeHeaderValue(rawPhone);
    const recipient = sanitizeHeaderValue(process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL);
    const subject = `New Print Inquiry from ${safeName}`;
    const textBody = [
      `Name: ${safeName}`,
      `Email: ${safeReplyTo}`,
      safePhone ? `Phone: ${safePhone}` : null,
      '',
      'Message:',
      rawMessage,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #5B4632; background: #FFFDF9; border: 1px solid #E8D5B7; border-radius: 12px; padding: 24px;">
        <h2 style="margin: 0 0 16px; color: #C86B28; font-size: 20px;">New Print Inquiry — David.work</h2>
        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(safeReplyTo)}</p>
        ${safePhone ? `<p style="margin: 6px 0;"><strong>Phone:</strong> ${escapeHtml(safePhone)}</p>` : ''}
        <hr style="border: none; border-top: 1px solid #E8D5B7; margin: 18px 0;" />
        <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
        <div style="white-space: pre-wrap; line-height: 1.6; color: #5B4632;">${escapeHtml(rawMessage)}</div>
      </div>
    `;

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const gmailAppPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '').trim();
    const smtpUser = process.env.SMTP_USER?.trim() || (gmailAppPass ? recipient : '');
    const smtpPass = process.env.SMTP_PASS?.trim() || gmailAppPass || '';

    try {
      if (resendApiKey) {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL?.trim() || 'David.work Contact <onboarding@resend.dev>',
            to: [recipient],
            reply_to: safeReplyTo,
            subject,
            text: textBody,
            html: htmlBody,
          }),
        });

        if (!resendRes.ok) {
          const errText = await resendRes.text();
          console.error('Resend API delivery error:', resendRes.status, errText);
          res.status(502).json({
            ok: false,
            error: 'Email service rejected the delivery request. Please verify RESEND_API_KEY.',
          });
          return;
        }

        res.json({ ok: true, delivered: true });
        return;
      }

      if (smtpUser && smtpPass) {
        const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
        const smtpPort = Number(process.env.SMTP_PORT) || 465;
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"David.work Print Inquiry" <${smtpUser}>`,
          to: recipient,
          replyTo: safeReplyTo,
          subject,
          text: textBody,
          html: htmlBody,
        });

        res.json({ ok: true, delivered: true });
        return;
      }

      res.json({ ok: true, delivered: false, reason: 'mail_not_configured' });
    } catch (err) {
      console.error('Contact email send error:', err);
      res.status(502).json({
        ok: false,
        error: 'Could not deliver the email right now. Please try again or email directly.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
