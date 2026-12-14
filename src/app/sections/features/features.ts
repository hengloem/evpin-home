import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-features',
  imports: [RevealDirective],
  template: `
    <section class="features" id="features">
      <div class="section-tag">{{ i18n.t().features.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().features.titleLine1 }}<br />{{ i18n.t().features.titleLine2 }}
      </h2>
      <p class="section-sub">{{ i18n.t().features.sub }}</p>

      <div class="features-grid">
        @for (f of i18n.t().features.items; track f.icon; let i = $index) {
          <article class="feature-card" appReveal [revealDelay]="(i % 3) * 60">
            <span class="feature-icon" aria-hidden="true">{{ f.icon }}</span>
            <h3>{{ f.title }}</h3>
            <p>{{ f.text }}</p>
            <div class="feature-detail">
              @for (tag of f.tags; track tag) {
                <span class="feature-tag">{{ tag }}</span>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .features { background: var(--black); }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2px;
      margin-top: 64px;
      border: 2px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      background: var(--border);
    }
    .feature-card {
      background: var(--card-bg);
      padding: 40px 36px;
      position: relative;
      overflow: hidden;
      transition: background 0.3s, opacity 0.6s ease, transform 0.6s ease;
    }
    .feature-card:hover { background: var(--card-hover); }
    .feature-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at 0% 0%, rgba(26, 255, 140, 0.04) 0%, transparent 60%);
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
    }
    .feature-card:hover::before { opacity: 1; }
    .feature-icon { font-size: 32px; margin-bottom: 20px; display: block; }
    h3 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 18px;
      letter-spacing: -0.3px;
      margin-bottom: 12px;
    }
    p { font-size: 14px; color: var(--text-secondary); line-height: 1.65; font-weight: 300; }
    .feature-detail { margin-top: 20px; display: flex; flex-wrap: wrap; gap: 6px; }
    .feature-tag {
      font-size: 11px;
      padding: 3px 9px;
      border-radius: 4px;
      background: var(--subtle-bg);
      color: var(--text-muted);
      border: 1px solid var(--border);
    }
    @media (max-width: 1100px) { .features-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 900px) { .features-grid { grid-template-columns: 1fr; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Features {
  protected readonly i18n = inject(I18nService);
}
