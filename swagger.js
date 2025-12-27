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
                url: "http://localhost:3000",
                description: "Servidor local",
            },
            {
                url: "https://task-manager-api-ouxb.onrender.com",
                description: "Servidor en producción",
            },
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
         customCss: `
  /* Tu CSS original */
  .swagger-ui .servers-title,
  .swagger-ui .servers,
  .swagger-ui section.models,
  .swagger-ui .opblock-section-header:has(+ .servers),
  .swagger-ui .opblock-section-header + .servers {
    display: none !important;
  }

  /* Elimina el espacio en blanco del contenedor */
  .swagger-ui .servers-wrapper {
    display: none !important;
    height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
  }
`

        })
    );

}

module.exports = swaggerDocs;
