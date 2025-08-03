// app/page.tsx
'use client';

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { EmailRequestBody, ApiResponse } from './api/types';

export default function HomePage() {
  const [formData, setFormData] = useState({
    to: '',
    subject: '',
    html: '',
    attachmentFile: null as File | null,
  });
  const [message, setMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prevData) => ({
      ...prevData,
      attachmentFile: file,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const attachments: EmailRequestBody['attachments'] = [];
      if (formData.attachmentFile) {
        const file = formData.attachmentFile;
        const base64Content = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              resolve(reader.result.split(',')[1]);
            } else {
              reject(new Error('Failed to read file.'));
            }
          };
          reader.onerror = () => reject(new Error('Error reading file.'));
          reader.readAsDataURL(file);
        });

        attachments.push({
          filename: formData.attachmentFile.name,
          content: base64Content,
          contentType: formData.attachmentFile.type,
        });
      }

      const requestBody: EmailRequestBody = {
        to: formData.to,
        subject: formData.subject,
        html: `<h2>${formData.html}</h2>`,
        attachments,
      };

      const response = await fetch('/api/v1/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const data: ApiResponse = await response.json();

      if (response.ok) {
        setMessage('¡Correo enviado exitosamente!');
        setFormData({ to: '', subject: '', html: '', attachmentFile: null });
      } else {
        setMessage(`Error: ${data.error || 'No se pudo enviar el correo.'}`);
      }
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      setMessage('Error de conexión con el servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Enviar Correo Electrónico de prueba LUMINIA</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ... (Formulario, igual que en el ejemplo anterior) ... */}
        <div>
          <label htmlFor="to" className="block text-sm font-medium text-gray-700">Destinatario</label>
          <input type="email" id="to" name="to" value={formData.to} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" required />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Asunto</label>
          <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" required />
        </div>
        <div>
          <label htmlFor="html" className="block text-sm font-medium text-gray-700">Contenido del Correo</label>
          <textarea id="html" name="html" value={formData.html} onChange={handleChange} rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" required />
        </div>
        <div>
          <label htmlFor="attachmentFile" className="block text-sm font-medium text-gray-700">Adjuntar archivo (PDF)</label>
          <input type="file" id="attachmentFile" name="attachmentFile" onChange={handleFileChange} className="mt-1 block w-full text-sm text-gray-500" accept=".pdf" />
        </div>
        <button type="submit" disabled={isLoading} className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400">
          {isLoading ? 'Enviando...' : 'Enviar Correo'}
        </button>
      </form>
      {message && (
        <div className={`mt-4 p-3 rounded-md ${message.startsWith('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {message}
        </div>
      )}
    </div>
  );
}