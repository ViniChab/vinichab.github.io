import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Subscription, interval, take } from 'rxjs';
import { DynamicContentService, I18nService, ImageModalService } from 'src/app/services';

@Component({
  selector: 'vini-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss'],
  standalone: true,
  imports: [RouterLink],
})
export class BlogComponent implements OnInit {
  @ViewChild('pageIframe') pageIframe?: ElementRef<HTMLIFrameElement>;

  public readonly dynamicContentService = inject(DynamicContentService);
  public readonly i18n = inject(I18nService);
  private readonly imageModalService = inject(ImageModalService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly domSanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  private readonly pageId = signal<string | null>(null);
  private heightPollSub?: Subscription;

  public readonly pages = this.dynamicContentService.pages;
  public readonly loadUrl = computed<SafeResourceUrl | undefined>(() => {
    const id = this.pageId();
    const list = this.pages();
    const lang = this.i18n.lang();
    if (id?.length && list[+id]) {
      const suffix = lang === 'en' ? '.en.html' : '.html';
      return this.domSanitizer.bypassSecurityTrustResourceUrl(
        `assets/pages/${id}${suffix}`
      );
    }
    return undefined;
  });

  public ngOnInit(): void {
    this.dynamicContentService.loadPages();

    const legacyPage = new URLSearchParams(window.location.search).get('page');
    if (legacyPage?.length) {
      window.history.replaceState(null, '', window.location.pathname);
      this.router.navigate(['/blog', legacyPage], { replaceUrl: true });
      return;
    }

    this.activatedRoute.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((paramMap) => {
        this.heightPollSub?.unsubscribe();
        this.pageId.set(paramMap.get('id'));
      });
  }

  /*
   * Nasty hack, wouldn't do this under normal circumstances
   * But this is a small personal blog, it's meant to be quite simple
   * This is a good enough solution
   * Don't copy this, kids
   */
  public onIframeLoad(): void {
    const iframeElement = this.pageIframe?.nativeElement;
    if (!iframeElement) {
      return;
    }

    const iframeDoc = iframeElement.contentWindow?.document;
    if (iframeDoc) {
      iframeDoc.addEventListener('click', (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'IMG') {
          const img = target as HTMLImageElement;
          this.imageModalService.open(img.currentSrc || img.src, img.alt || '');
        }
      });
    }

    const updateIframeHeight = () => {
      const body = iframeElement.contentWindow?.document.body;
      if (body) {
        iframeElement.style.height = body.scrollHeight + 'px';
      }
    };

    updateIframeHeight();

    this.heightPollSub?.unsubscribe();
    this.heightPollSub = interval(1000)
      .pipe(take(10), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => updateIframeHeight());
  }
}
