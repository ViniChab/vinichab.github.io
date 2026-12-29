import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'pt' | 'en';

const STORAGE_KEY = 'lang';

const TRANSLATIONS = {
  pt: {
    subheader: 'Programador programando programas',
    cleanBg: 'Fundo limpo',
    showBg: 'Mostrar fundo',
    navAbout: 'Sobre mim',
    navBlog: 'Blog',
    navYoutube: 'YouTube',
    aboutTitle: 'Sobre mim',
    aboutRole: 'Desenvolvedor de Software · Angular',
    aboutBio1:
      'Trabalho com desenvolvimento de software desde 2018. Já trabalhei em aplicações web para pequenas startups e grandes empresas. Sou formado em Análise e Desenvolvimento de Sistemas, e foco principalmente em desenvolvimento Angular, mas estou sempre disposto a experimentar outras tecnologias.',
    aboutBio2:
      'Gosto muito de programar e de fazer parte de um time. Busco ser não só um ótimo desenvolvedor, mas também alguém legal de se trabalhar junto. Me dou bem com todo mundo e faço questão de construir relações amigáveis no dia a dia.',
    blogTitle: 'Blog',
    blogLangNote: 'Post escrito sem IA',
    back: '← Voltar',
    youtubeTitle: 'YouTube',
    youtubeSubtitle: 'Os 3 primeiros vídeos da playlist',
    youtubeMore: 'Mais no Youtube ↗',
    closeImage: 'Fechar imagem',
    avatarAlt: 'Foto de Vinícius Chab',
    ootTitle: 'Enfim, toma aí Ocarina of Time:',
    ootNote:
      'Eu liguei pro meu amigo pessoal Miyamoto e ele disse que tudo bem.',
    ootPlay: '▶ Jogar Ocarina of Time',
    ootClose: 'Fechar emulador',
    ootControls: 'Suporta teclado, controle (gamepad) e touch no mobile.',
  },
  en: {
    subheader: 'Programmer programming programs',
    cleanBg: 'Clean background',
    showBg: 'Show background',
    navAbout: 'About me',
    navBlog: 'Blog',
    navYoutube: 'YouTube',
    aboutTitle: 'About me',
    aboutRole: 'Software Developer · Angular',
    aboutBio1:
      "I've been working as a developer since 2018. I've already worked with small startups and big companies. I have a degree in System Analysis and Development.",
    aboutBio2:
      'I enjoy coding and being part of a team. I aspire to be a great developer and an awesome guy to work with, I have no issues with anybody, and always intend on building friendly relations.',
    blogTitle: 'Blog',
    blogLangNote: 'Post written originally in Portuguese (without AI)',
    back: '← Back',
    youtubeTitle: 'YouTube',
    youtubeSubtitle: 'Top 3 videos from the playlist',
    youtubeMore: 'More on YouTube ↗',
    closeImage: 'Close image',
    avatarAlt: 'Photo of Vinícius Chab',
    ootTitle: "Anyway, here's Ocarina of Time:",
    ootNote:
      "I called my personal friend Miyamoto and he said it's fine.",
    ootPlay: '▶ Play Ocarina of Time',
    ootClose: 'Close emulator',
    ootControls: 'Supports keyboard, gamepad, and mobile touch controls.',
  },
} as const;

export type TranslationSet = (typeof TRANSLATIONS)[Lang];

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  public readonly lang = signal<Lang>(this.detectInitialLang());
  public readonly t = computed<TranslationSet>(() => TRANSLATIONS[this.lang()]);

  constructor() {
    this.syncDocumentLang(this.lang());
  }

  public toggleLang(): void {
    const next: Lang = this.lang() === 'pt' ? 'en' : 'pt';
    this.lang.set(next);
    localStorage.setItem(STORAGE_KEY, next);
    this.syncDocumentLang(next);
  }

  private detectInitialLang(): Lang {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }

    const browserLang = (
      navigator.languages?.[0] ||
      navigator.language ||
      ''
    ).toLowerCase();

    return browserLang.startsWith('pt') ? 'pt' : 'en';
  }

  private syncDocumentLang(lang: Lang): void {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }
}
