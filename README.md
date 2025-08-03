# API de Envío de Correos con Next.js y Nodemailer
###Ing Vidal Alvarez.

Una API simple y robusta para enviar correos electrónicos a través de **SMTP de Google**, utilizando **Next.js App Router** y **TypeScript**. Esta solución es ideal para proyectos que requieren un envío de correos básico, como notificaciones o confirmaciones, y puede ser utilizada por cualquier frontend.

## Características

-   **API RESTful**: Endpoint simple para el envío de correos (`/api/v1/email/send`).
-   **Nodemailer**: Utiliza la biblioteca Nodemailer para interactuar de forma segura con el servidor SMTP de Google.
-   **Plantilla de Correo Profesional**: Incluye una plantilla HTML predefinida para correos con un formato elegante y moderno.
-   **TypeScript**: Todo el proyecto está desarrollado con TypeScript para garantizar la robustez y un tipado seguro.
-   **Manejo de Adjuntos**: Permite adjuntar archivos (por ejemplo, facturas en PDF) al correo.

## Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/es) (versión 18 o superior) y [npm](https://www.npmjs.com/) en tu sistema.

## Configuración

### 1. Clona el repositorio

```bash
git clone [https://github.com/ReynaldoAlvarez/email-lite.git](https://github.com/ReynaldoAlvarez/email-lite.git)
cd nombre-del-repositorio