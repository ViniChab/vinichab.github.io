import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren,
  inject,
} from '@angular/core';
import { I18nService } from 'src/app/services';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  cuePlaylist(options: {
    listType: 'playlist';
    list: string;
    index: number;
  }): void;
  destroy(): void;
}

const PLAYLIST_ID = 'PLPKRxV5X4VcUcx6ZfeUeyUIlTYvsmSYEm';
let ytApiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) {
    return Promise.resolve();
  }
  if (!ytApiPromise) {
    ytApiPromise = new Promise<void>((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve();
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    });
  }
  return ytApiPromise;
}

@Component({
  selector: 'vini-youtube',
  templateUrl: './youtube.component.html',
  styleUrls: ['./youtube.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('playerHost') playerHosts!: QueryList<ElementRef<HTMLElement>>;

  public readonly i18n = inject(I18nService);
  public readonly videoIndices = [0, 1, 2];
  private players: YTPlayer[] = [];
  private destroyed = false;

  public async ngAfterViewInit(): Promise<void> {
    await loadYouTubeApi();
    if (this.destroyed || !window.YT?.Player) {
      return;
    }

    const YT = window.YT;
    this.playerHosts.forEach((host, idx) => {
      const player = new YT.Player(host.nativeElement, {
        playerVars: {
          rel: 0,
        },
        events: {
          onReady: (event) => {
            event.target.cuePlaylist({
              listType: 'playlist',
              list: PLAYLIST_ID,
              index: this.videoIndices[idx],
            });
          },
        },
      });
      this.players.push(player);
    });
  }

  public ngOnDestroy(): void {
    this.destroyed = true;
    this.players.forEach((player) => player.destroy());
    this.players = [];
  }
}
