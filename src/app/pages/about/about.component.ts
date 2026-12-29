import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { I18nService } from 'src/app/services';

@Component({
  selector: 'vini-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  public readonly i18n = inject(I18nService);
  public readonly avatarSrc = signal('assets/images/vini2.jpeg');
  public readonly emulatorActive = signal(false);

  public onAvatarError(): void {
    if (this.avatarSrc() !== 'https://github.com/vinichab.png') {
      this.avatarSrc.set('https://github.com/vinichab.png');
    }
  }

  public toggleEmulator(): void {
    this.emulatorActive.update((active) => !active);
  }
}
