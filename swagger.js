const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Task Manager API",
            version: "1.0.0",
            description: "Documentación de la API del gestor de tareas",
        },
        tags: [
            { name: "Auth", description: "Endpoints de autenticación" },
            { name: "Tasks", description: "Gestión de tareas" }
        ],
        servers: [
          {
                url: "https://task-manager-api-ouxb.onrender.com",
                description: "Servidor en producción",
            }, 
          {
                url: "http://localhost:3000",
                description: "Servidor local",
          }            
        ],
    },
    apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

function swaggerDocs(app) {
    app.use(
        "/api-docs",
        swaggerUi.serve,
        swaggerUi.setup(swaggerSpec, {
            customSiteTitle: "Task Manager API – Docs",
  customCss: `
  /* ============================
     VARIABLES DE TU LANDING
  ============================ */
  :root {
    --primary: #4CAF50;
    --primary-dark: #43a047;
    --dark: #0f172a;
    --muted: #64748b;
    --bg: #f8fafc;
    --border: #e5e7eb;
  }

  body {
    background: var(--bg) !important;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
  }

  /* ============================
     OCULTAR SERVERS (TU CSS)
  ============================ */
  .swagger-ui .servers-title,
  .swagger-ui .servers,
  .swagger-ui section.models,
  .swagger-ui .opblock-section-header:has(+ .servers),
  .swagger-ui .opblock-section-header + .servers {
    display: none !important;
  }

  .swagger-ui .servers-wrapper {
    display: none !important;
    height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  /* ============================
     TOPBAR ESTILO LANDING
  ============================ */
  .swagger-ui .topbar {
    background: white !important;
    border-bottom: 1px solid var(--border) !important;
    padding: 12px 24px !important;
  }

  .swagger-ui .topbar-wrapper .link span {
    color: var(--primary) !important;
    font-weight: 700 !important;
    font-size: 20px !important;
  }

  /* ============================
     TITULOS Y TEXTOS
  ============================ */
  .swagger-ui .info h1,
  .swagger-ui .info h2,
  .swagger-ui .info p {
    color: var(--dark) !important;
  }

  .swagger-ui .info p {
    color: var(--muted) !important;
    font-size: 15px !important;
  }

  /* ============================
     TARJETAS DE ENDPOINTS
     (estilo limpio como tu landing)
  ============================ */
  .swagger-ui .opblock {
    border-radius: 16px !important;
    border: 1px solid var(--border) !important;
    background: white !important;
    box-shadow: 0 8px 20px rgba(0,0,0,0.06) !important;
    margin-bottom: 24px !important;
  }

  .swagger-ui .opblock-summary {
    border-radius: 16px !important;
    padding: 18px !important;
  }

  /* ============================
     COLORES DE MÉTODOS
     (adaptados a tu estilo)
  ============================ */
  .opblock-get .opblock-summary-method {
    background: #3b82f6 !important;
  }

  .opblock-post .opblock-summary-method {
    background: var(--primary) !important;
  }

  .opblock-put .opblock-summary-method {
    background: #eab308 !important;
  }

  .opblock-delete .opblock-summary-method {
    background: #ef4444 !important;
  }

  .swagger-ui .opblock-summary-method {
    border-radius: 8px !important;
    padding: 6px 14px !important;
    font-weight: 600 !important;
  }

  /* ============================
     BOTONES
  ============================ */
  .swagger-ui .btn {
    border-radius: 10px !important;
    font-weight: 600 !important;
    padding: 10px 18px !important;
  }

  .swagger-ui .btn.execute {
    background: var(--primary) !important;
    color: white !important;
  }

  .swagger-ui .btn.execute:hover {
    background: var(--primary-dark) !important;
  }

  /* ============================
     INPUTS Y TEXTAREAS
  ============================ */
  .swagger-ui input,
  .swagger-ui textarea,
  .swagger-ui select {
    border-radius: 10px !important;
    border: 1px solid var(--border) !important;
    padding: 10px !important;
  }

  /* ============================
     RESPUESTAS
  ============================ */
  .swagger-ui .response-col_description__inner {
    background: #f1f5f9 !important;
    border-radius: 12px !important;
    padding: 16px !important;
  }
`

        })
    );
}

module.exports = swaggerDocs;
