
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ ok:false, error:'Method not allowed' });
  try {
    const nodemailer = (await import('nodemailer')).default as any;
    const { toName, subject, text } = req.body || {};
    if (!toName) return res.status(400).json({ ok:false, error:'Missing student name' });

    const user = process.env.MAIL_USER as string;
    const pass = process.env.MAIL_PASS as string;
    const reply = process.env.REPLY_TO || user;
    if (!user || !pass) return res.status(500).json({ ok:false, error:'MAIL_USER/MAIL_PASS not configured' });

    const transport = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass }
    });

    const campus = process.env.NEXT_PUBLIC_CAMPUS_NAME || 'Success Tutoring Parramatta';
    const to = toName; // Your team manually enters parent email or resolves from contacts sheet if desired
    const mail = await transport.sendMail({
      from: `${campus} <${user}>`,
      to,
      subject: subject || `${campus} Feedback`,
      text,
      replyTo: reply
    });

    return res.status(200).json({ ok:true, id: mail.messageId || null });
  } catch (e:any) {
    return res.status(500).json({ ok:false, error: e?.message || 'Send failed' });
  }
}
