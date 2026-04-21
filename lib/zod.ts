import z from 'zod';

export const UploadSchema = z.object({
  pdfFile: z
    .instanceof(File, { message: 'PDF file is required' })
    .refine((file) => file.type === 'application/pdf', {
      message: 'File must be a PDF',
    })
    .refine((file) => file.size <= 50 * 1024 * 1024, {
      message: 'PDF file must be less than 50MB',
    }),
  coverImage: z
    .instanceof(File)
    .optional()
    .nullable()
    .refine(
      (file) => !file || ['image/jpeg', 'image/png', 'image/webp'].includes(file.type),
      {
        message: 'Cover image must be JPEG, PNG, or WebP',
      }
    )
    .refine(
      (file) => !file || file.size <= 10 * 1024 * 1024,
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
