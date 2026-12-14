import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, TRANSLATIONS } from './translations';

const STORAGE_KEY = 'evpin_home_lang';

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'km' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(getInitialLang());
  readonly t = computed(() => TRANSLATIONS[this.lang()]);

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
        document.body.classList.toggle('lang-km', current === 'km');
        document.title =
          current === 'km'
            ? 'EVPin — បណ្តាញស្ថានីយ៍សាកថ្មរថយន្តអគ្គិសនីនៅកម្ពុជា'
            : 'EVPin — Cambodia EV Charging Station Network & Mobility Platform';
        const desc = document.querySelector('meta[name="description"]');
        if (desc) {
          desc.setAttribute(
            'content',
            current === 'km'
              ? 'EVPin ភ្ជាប់អ្នកបើកបររថយន្តអគ្គិសនីទូទាំងប្រទេសកម្ពុជាទៅកាន់ស្ថានីយ៍សាកថ្មជាង 280+ គ្រប់រាជធានី-ខេត្ត។'
              : 'EVPin connects electric vehicle drivers across Cambodia to 280+ verified EV charging stations across all provinces — fast, operator-neutral, privacy-first, and bilingual in Khmer and English.',
          );
        }
      }
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // ignore storage errors
      }
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  toggle(): void {
    this.lang.update((l) => (l === 'en' ? 'km' : 'en'));
  }
}
