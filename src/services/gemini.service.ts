
import { inject, Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private readonly http = inject(HttpClient);
  private readonly genAI: GoogleGenAI;

  constructor() {
    // IMPORTANT: The API key is sourced from environment variables.
    // Do not hardcode or expose the API key in the client-side code.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error('API_KEY environment variable not set.');
      throw new Error('API_KEY environment variable not set.');
    }
    this.genAI = new GoogleGenAI({ apiKey });
  }

  private async imageUrlToBase64(imageUrl: string): Promise<{mimeType: string, data: string}> {
    try {
      const blob = await firstValueFrom(this.http.get(imageUrl, { responseType: 'blob' }));
      const mimeType = blob.type;

      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const base64String = (reader.result as string).split(',')[1];
          resolve({ mimeType, data: base64String });
        };
        reader.readAsDataURL(blob);
      });
    } catch (error) {
       console.error('Error fetching or converting image:', error);
       // This error can be caused by CORS policies on the image server.
       throw new Error('Could not fetch image. The server may have CORS restrictions.');
    }
  }
  
  async generateCaptionFromImage(imageUrl: string): Promise<string> {
    try {
      const { mimeType, data } = await this.imageUrlToBase64(imageUrl);

      const imagePart = {
        inlineData: { mimeType, data },
      };
      
      const textPart = {
        text: 'Write a short, engaging Instagram caption for this image. Include 2-3 relevant hashtags.'
      };

      const response = await this.genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
      });

      return response.text;
    } catch (error) {
      console.error('Error generating caption with Gemini:', error);
      return 'Sorry, I couldn\'t come up with a caption right now.';
    }
  }
}
