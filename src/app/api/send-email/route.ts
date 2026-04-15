import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, country, message } = body;

    // Validate required fields
    if (!name || !email || !country || !message) {
      return NextResponse.json(
        { success: false, message: 'Faltan campos obligatorios' },
        { status: 400 }
      );
    }

    // Configuración del servidor SMTP (Google Workspace)
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true, // true para 465, false para otros puertos
      auth: {
        user: process.env.EMAIL_USER, // correo de Google Workspace (ej. info@clonargen.com)
        pass: process.env.EMAIL_PASS, // IMPORTANTE: Generar una "Contraseña de aplicación" en Google
      },
    });

    // Configurar el correo a enviar
    const mailOptions = {
      from: `Formulario Web <${process.env.EMAIL_USER}>`, // Obligatorio que sea el mismo email validado
      replyTo: email, // Para que al dar "Responder", se envíe al cliente
      to: [process.env.EMAIL_USER as string, process.env.EMAIL_RECEIVER_2 as string].filter(Boolean), // A dónde te llegará el correo a ti (múltiples destinatarios)
      subject: `NUEVA CONSULTA - Clonación Equina: ${name} (${country})`,
      text: `Has recibido una nueva consulta:\n\nNombre: ${name}\nEmail: ${email}\nPaís: ${country}\nMensaje: ${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #2c3e50;">Nueva consulta de Clonación Equina</h2>
          <hr style="border: 1px solid #eee;" />
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>País:</strong> ${country}</p>
          <p><strong>Mensaje:</strong></p>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 10px;">
            ${message.replace(/\n/g, '<br/>')}
          </div>
        </div>
      `,
    };

    // Enviar el email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: 'Correo enviado con éxito' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error enviando el correo:', error);
    return NextResponse.json(
      { success: false, message: 'Error interno del servidor al enviar el correo' },
      { status: 500 }
    );
  }
}
