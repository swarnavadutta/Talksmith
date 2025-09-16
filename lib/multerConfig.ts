// File upload configuration for Next.js API routes
export const allowedMimeTypes = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/markdown'
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit

export function validateFileType(mimeType: string): boolean {
  return allowedMimeTypes.includes(mimeType);
}

export function validateFileSize(size: number): boolean {
  return size <= MAX_FILE_SIZE;
}
