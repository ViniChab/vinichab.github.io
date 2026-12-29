import { Injectable, signal } from '@angular/core';

export interface ExpandedImage {
  src: string;
  alt: string;
}

@Injectable({
  providedIn: 'root',
})
export class ImageModalService {
  public readonly image = signal<ExpandedImage | null>(null);

  public open(src: string, alt: string = ''): void {
    this.image.set({ src, alt });
  }

  public close(): void {
    this.image.set(null);
  }
}
