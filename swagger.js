const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const isProduction = process.env.NODE_ENV === "production";

const serverUrl = isProduction
  ? "https://task-manager-api-ouxb.onrender.com"
  : "http://localhost:3000";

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
        url: serverUrl,
        description: isProduction ? "Servidor en producción" : "Servidor local",
      },
      {
        url: "https://task-manager-api-ouxb.onrender.com",
        description: "Producción (manual)",
      },
      {
        url: "http://localhost:3000",
        description: "Local (manual)",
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
        /* (tu CSS personalizado tal cual lo tienes) */
      `
    })
  );
}

module.exports = swaggerDocs;
