// types.ts o app/api/types.ts

// Define la estructura de un archivo adjunto
export interface Attachment {
  filename: string;
  content: string; // El contenido en base64
  contentType: string;
}

// Define la estructura del cuerpo de la petición POST
export interface EmailRequestBody {
  to: string;
  subject: string;
  html: string;
  attachments?: Attachment[];
}

// Define la estructura de la respuesta de la API
export interface ApiResponse {
  message?: string;
  error?: string;
}