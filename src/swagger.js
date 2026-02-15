const swaggerJSDoc = require("swagger-jsdoc");

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "KGL Produce API",
      version: "1.0.0"
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },
      schemas: {
        Procurement: {
          type: "object",
          required: [
            "produceName",
            "produceType",
            "date",
            "time",
            "tonnageKg",
            "costUgX",
            "dealerName",
            "branch",
            "contact",
            "sellingPriceUgX"
          ],
          properties: {
            produceName: { type: "string", example: "Beans" },
            produceType: { type: "string", example: "Dry" },
            date: { type: "string", example: "2026-02-15" },
            time: { type: "string", example: "14:30" },
            tonnageKg: { type: "integer", minimum: 100, example: 500 },
            costUgX: { type: "integer", minimum: 10000, example: 150000 },
            dealerName: { type: "string", example: "Kato Farms" },
            branch: { type: "string", enum: ["Maganjo", "Matugga"] },
            contact: { type: "string", example: "+256701234567" },
            sellingPriceUgX: { type: "integer", example: 200000 }
          }
        },
        CashSale: {
          type: "object",
          required: ["produceName", "tonnageKg", "amountPaidUgX", "buyerName", "salesAgentName", "date", "time"],
          properties: {
            produceName: { type: "string", example: "Beans" },
            tonnageKg: { type: "integer", minimum: 1, example: 200 },
            amountPaidUgX: { type: "integer", minimum: 10000, example: 800000 },
            buyerName: { type: "string", example: "Musa" },
            salesAgentName: { type: "string", example: "Amina" },
            date: { type: "string", example: "2026-02-15" },
            time: { type: "string", example: "15:10" }
          }
        },
        CreditSale: {
          type: "object",
          required: [
            "buyerName",
            "nin",
            "location",
            "contacts",
            "amountDueUgX",
            "salesAgentName",
            "dueDate",
            "produceName",
            "produceType",
            "tonnageKg",
            "dispatchDate"
          ],
          properties: {
            buyerName: { type: "string", example: "John Doe" },
            nin: { type: "string", example: "CF123456789012" },
            location: { type: "string", example: "Kawempe" },
            contacts: { type: "string", example: "+256701234567" },
            amountDueUgX: { type: "integer", minimum: 10000, example: 1200000 },
            salesAgentName: { type: "string", example: "Amina" },
            dueDate: { type: "string", example: "2026-03-01" },
            produceName: { type: "string", example: "Maize" },
            produceType: { type: "string", example: "Dry" },
            tonnageKg: { type: "integer", minimum: 1, example: 300 },
            dispatchDate: { type: "string", example: "2026-02-15" }
          }
        },
        UserRegistration: {
          type: "object",
          required: ["username", "email", "password", "role"],
          properties: {
            username: { type: "string", example: "manager1" },
            email: { type: "string", example: "manager@example.com" },
            password: { type: "string", example: "Passw0rd!" },
            role: { type: "string", enum: ["Manager", "SalesAgent"] }
          }
        },
        Login: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "manager@example.com" },
            password: { type: "string", example: "Passw0rd!" }
          }
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
});

module.exports = swaggerSpec;
