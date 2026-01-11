import { z } from "zod";
import { insertTransactionSchema, ranks, transactions, insertRankSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  ranks: {
    list: {
      method: "GET" as const,
      path: "/api/ranks",
      responses: {
        200: z.array(z.custom<typeof ranks.$inferSelect>()),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/ranks/:id",
      responses: {
        200: z.custom<typeof ranks.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    // Admin only
    create: {
      method: "POST" as const,
      path: "/api/ranks",
      input: insertRankSchema,
      responses: {
        201: z.custom<typeof ranks.$inferSelect>(),
        401: errorSchemas.unauthorized,
        400: errorSchemas.validation,
      },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/ranks/:id",
      responses: {
        204: z.void(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
  },
  transactions: {
    create: {
      method: "POST" as const,
      path: "/api/transactions",
      input: insertTransactionSchema,
      responses: {
        201: z.custom<typeof transactions.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    // Admin only
    list: {
      method: "GET" as const,
      path: "/api/transactions",
      responses: {
        200: z.array(z.custom<typeof transactions.$inferSelect & { rankName: string }>()),
        401: errorSchemas.unauthorized,
      },
    },
    approve: {
      method: "PATCH" as const,
      path: "/api/transactions/:id/approve",
      responses: {
        200: z.custom<typeof transactions.$inferSelect>(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
    reject: {
      method: "PATCH" as const,
      path: "/api/transactions/:id/reject",
      responses: {
        200: z.custom<typeof transactions.$inferSelect>(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
