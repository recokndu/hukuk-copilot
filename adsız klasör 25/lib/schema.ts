import { z } from "zod";

export const chatMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant"]),
  content: z.string().min(1)
});

export const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1),
  caseContext: z
    .object({
      id: z.string().optional(),
      title: z.string().optional(),
      summary: z.string().optional()
    })
    .optional()
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
