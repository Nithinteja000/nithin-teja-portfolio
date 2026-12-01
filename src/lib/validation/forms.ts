import { z } from 'zod';

export function sanitizePlainText(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .transform(sanitizePlainText)
    .pipe(z.string().min(2, 'Please enter your name (at least 2 characters).').max(120)),
  email: z
    .string()
    .transform((v) => v.trim().toLowerCase())
    .pipe(z.string().email('Please enter a valid email address.').max(180)),
  subject: z
    .string()
    .transform(sanitizePlainText)
    .pipe(z.string().min(3, 'Please include a short subject.').max(180)),
  message: z
    .string()
    .transform(sanitizePlainText)
    .pipe(z.string().min(10, 'Please share a bit more detail (at least 10 characters).').max(4000)),
  inquiry_type: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizePlainText(v) : undefined)),
  // Honeypot field — must stay empty for real humans
  website: z.string().optional().default(''),
});

export const collaborationSubmissionSchema = z.object({
  name: z
    .string()
    .transform(sanitizePlainText)
    .pipe(z.string().min(2, 'Please enter your name (at least 2 characters).').max(120)),
  email: z
    .string()
    .transform((v) => v.trim().toLowerCase())
    .pipe(z.string().email('Please enter a valid email address.').max(180)),
  profession_background: z
    .string()
    .transform(sanitizePlainText)
    .pipe(
      z
        .string()
        .min(2, 'Tell me what you do or study (any background is welcome).')
        .max(200)
    ),
  building_interest: z
    .string()
    .transform(sanitizePlainText)
    .pipe(
      z
        .string()
        .min(5, 'Share what you are interested in building or exploring.')
        .max(1000)
    ),
  message: z
    .string()
    .optional()
    .transform((v) => (v ? sanitizePlainText(v) : undefined))
    .pipe(z.string().max(4000).optional()),
  // Honeypot field — must stay empty for real humans
  company_url: z.string().optional().default(''),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
export type CollaborationSubmissionInput = z.infer<typeof collaborationSubmissionSchema>;
