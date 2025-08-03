// app/api/v1/email/send/route.ts
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { EmailRequestBody, ApiResponse } from '../../../types'; // Ajusta la ruta si es necesario

function createEmailTemplate(details: {
  sender: string;
  to: string;
  subject: string;
  messageHtml: string;
}) {
  return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333333;
          background-color: #f4f4f4;
          margin: 0;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: auto;
          background: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          padding-bottom: 20px;
          border-bottom: 1px solid #eeeeee;
        }
        .header h1 {
          color: #1a73e8; /* Color de Google para un toque moderno */
          font-size: 24px;
        }
        .content {
          padding-top: 20px;
        }
        .footer {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid #eeeeee;
          margin-top: 20px;
          font-size: 12px;
          color: #777777;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Correo de soporte aiLuminia.com</h1>
        </div>
        <div class="content">
          <p><strong>De:</strong> support@ailuminia.com</p>
          <p><strong>Para:</strong> ${details.to}</p>
          <p><strong>Asunto:</strong> ${details.subject}</p>
          <hr>
          ${details.messageHtml}
        </div>
        <div class="footer">
          <p>Este es un correo electrónico automatizado. Por favor, no responda a este mensaje.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
export async function POST(request: Request) {
  try {
    // 1. Validar las variables de entorno
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    if (!user || !pass) {
      return NextResponse.json<ApiResponse>({ error: 'Faltan credenciales del servidor de correo.' }, { status: 500 });
    }

    // 2. Parsear y validar el cuerpo de la petición
    const body: EmailRequestBody = await request.json();
    const { to, subject, html, attachments } = body;

    if (!to || !subject || !html) {
      return NextResponse.json<ApiResponse>({ error: 'Faltan campos obligatorios: to, subject, o html.' }, { status: 400 });
    }

    // 3. Configurar el transportador de Nodemailer
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    const fullHtml = createEmailTemplate({
      sender: 'support@ailuminia.com',
      to: to,
      subject: subject,
      messageHtml: html,
    });
    // 4. Preparar las opciones del correo
    const mailOptions = {
      from: 'support@ailuminia.com',
      to,
      subject,
      html:fullHtml,
      attachments: attachments?.map(attachment => ({
        filename: attachment.filename,
        content: Buffer.from(attachment.content, 'base64'),
        contentType: attachment.contentType,
      })),
    };

    // 5. Enviar el correo
    await transporter.sendMail(mailOptions);

    return NextResponse.json<ApiResponse>({ message: 'Correo enviado exitosamente.' }, { status: 200 });
  } catch (error: unknown) {
    console.error('Error al enviar el correo:', error);
    if (error instanceof Error) {
      return NextResponse.json<ApiResponse>({ error: `Error interno del servidor: ${error.message}` }, { status: 500 });
    }
    return NextResponse.json<ApiResponse>({ error: 'Error interno del servidor.' }, { status: 500 });
  }
}