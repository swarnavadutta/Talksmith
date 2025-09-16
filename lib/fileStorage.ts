import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

export interface FileMetadata {
  id: string;
  originalName: string;
  filename: string;
  path: string;
  size: number;
  mimetype: string;
  uploadedAt: string;
}

// In-memory storage for file metadata (same as backend)
const uploadedFiles = new Map<string, FileMetadata>();

// Uploads directory
const uploadsDir = path.join(process.cwd(), 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

export class FileStorage {
  static getUploadsDir(): string {
    return uploadsDir;
  }

  static generateUniqueFilename(originalName: string): string {
    const uniqueId = randomUUID();
    const extension = path.extname(originalName);
    return `${uniqueId}${extension}`;
  }

  static saveFileMetadata(metadata: FileMetadata): void {
    uploadedFiles.set(metadata.id, metadata);
  }

  static getFileMetadata(fileId: string): FileMetadata | undefined {
    return uploadedFiles.get(fileId);
  }

  static getAllFiles(): FileMetadata[] {
    return Array.from(uploadedFiles.values());
  }

  static deleteFile(fileId: string): boolean {
    const metadata = uploadedFiles.get(fileId);
    if (!metadata) return false;

    // Delete physical file
    if (fs.existsSync(metadata.path)) {
      fs.unlinkSync(metadata.path);
    }

    // Remove from memory
    uploadedFiles.delete(fileId);
    return true;
  }

  static fileExists(fileId: string): boolean {
    return uploadedFiles.has(fileId);
  }
}
