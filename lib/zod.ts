import z from 'zod';
import {
  MAX_FILE_SIZE,
  ACCEPTED_PDF_TYPES,
  MAX_IMAGE_SIZE,
  ACCEPTED_IMAGE_TYPES,
} from '@/lib/constatns';

export const UploadSchema = z.object({
  pdfFile: z
    .instanceof(File, { message: 'PDF file is required' })
    .refine((file) => ACCEPTED_PDF_TYPES.includes(file.type), {
      message: 'File must be a PDF',
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: 'PDF file must be less than 50MB',
    }),
  coverImage: z
    .instanceof(File)
    .optional()
    .nullable()
    .refine(
      (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
      {
        message: 'Cover image must be JPEG, PNG, WebP, or JPG',
      }
    )
    .refine(
      (file) => !file || file.size <= MAX_IMAGE_SIZE,
      {
        message: 'Cover image must be less than 10MB',
      }
    ),
  title: z
    .string({ message: 'Title is required' })
    .min(1, { message: 'Title is required' })
    .max(200, { message: 'Title must be less than 200 characters' }),
  author: z
    .string({ message: 'Author name is required' })
    .min(1, { message: 'Author name is required' })
    .max(100, { message: 'Author name must be less than 100 characters' }),
  voiceId: z
    .string({ message: 'Please select a voice' })
    .min(1, { message: 'Please select a voice' }),
});

export type UploadFormData = z.infer<typeof UploadSchema>;
