import { z } from 'zod';
import { idSchema } from '../../../../shared/schema/base.schema';

export const signatureSchema = z.object({
  documentId: idSchema,
  signerName: z.string().min(2),
  signerEmail: z.string().email().optional(),
  signerDocument: z.string().optional(),
  status: z.enum(['pending','signed','rejected','expired']).default('pending'),
  signedAt: z.string().optional(),
  ipAddress: z.string().optional(),
});

export type SignatureFormData = z.infer<typeof signatureSchema>;
