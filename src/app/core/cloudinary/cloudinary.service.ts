
import { Injectable } from '@angular/core';

import { environment } from '../../../environments/environment';

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
}

@Injectable({
  providedIn: 'root',
})
export class CloudinaryService {
  private readonly maxFileSize = 5 * 1024 * 1024;

  private readonly allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ];

  async uploadProfilePhoto(file: File): Promise<string> {
    this.validateImage(file);

    const formData = new FormData();

    formData.append('file', file);
    formData.append('upload_preset', environment.cloudinary.uploadPreset);

    const uploadUrl =
      `https://api.cloudinary.com/v1_1/` +
      `${environment.cloudinary.cloudName}/image/upload`;

    const response = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
    });

    const result = (await response.json()) as
      | CloudinaryUploadResponse
      | { error?: { message?: string } };

    if (!response.ok) {
      const message =
        'error' in result
          ? result.error?.message
          : undefined;

      throw new Error(message || 'Profile photo upload failed.');
    }

    if (!('secure_url' in result) || !result.secure_url) {
      throw new Error('Cloudinary did not return a valid image URL.');
    }

    return result.secure_url;
  }

  private validateImage(file: File): void {
    if (!this.allowedTypes.includes(file.type)) {
      throw new Error('Only JPG, PNG and WebP images are allowed.');
    }

    if (file.size > this.maxFileSize) {
      throw new Error('Profile photo must not exceed 5 MB.');
    }

    if (file.size === 0) {
      throw new Error('The selected image is empty.');
    }
  }
}
