import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { DynamicPage } from '../../models/dynamic-page.model';

@Injectable({
  providedIn: 'root',
})
export class DynamicContentService {
  private readonly pagesUrl = 'assets/pages';
  private started = false;
  private buffer: DynamicPage[] = [];

  public readonly pages = signal<DynamicPage[]>([]);
  public readonly loaded = signal(false);

  constructor(private http: HttpClient) {}

  public loadPages(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    this.fetchNext(0);
  }

  private fetchNext(index: number): void {
    this.http.get<DynamicPage>(`${this.pagesUrl}/${index}.json`).subscribe({
      next: (page) => {
        this.buffer.push(page);
        this.fetchNext(index + 1);
      },
      error: () => {
        this.pages.set([...this.buffer]);
        this.loaded.set(true);
      },
    });
  }
}
