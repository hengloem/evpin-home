import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-why-us',
  imports: [RevealDirective],
  template: `
    <section class="why-section" id="why-us">
      <div class="section-tag">{{ i18n.t().whyUs.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().whyUs.titleLine1 }}<br />{{ i18n.t().whyUs.titleLine2 }}
      </h2>
      <p class="section-sub">{{ i18n.t().whyUs.sub }}</p>

      <div class="why-grid">
        @for (item of i18n.t().whyUs.items; track item.num; let i = $index) {
          <article class="why-card" appReveal [revealDelay]="(i % 3) * 60">
            <div class="why-top">
              <span class="why-icon" aria-hidden="true">{{ item.icon }}</span>
              <span class="why-num">{{ item.num }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .why-section {
      background: var(--black);
      border-top: 1px solid var(--border);
    }
    .why-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-top: 56px;
    }
    .why-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px 28px;
      transition: border-color 0.25s, transform 0.25s, opacity 0.6s ease;
    }
    .why-card.visible:hover {
      border-color: rgba(26, 255, 140, 0.28);
      transform: translateY(-3px);
    }
    .why-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .why-icon { font-size: 28px; }
    .why-num {
      font-family: var(--font-display);
      font-size: 13px;
      font-weight: 800;
      color: rgba(26, 255, 140, 0.45);
      letter-spacing: 0.08em;
    }
    h3 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 17px;
      letter-spacing: -0.3px;
      margin-bottom: 10px;
    }
    p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.65;
      font-weight: 300;
    }
    @media (max-width: 1100px) { .why-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 720px) { .why-grid { grid-template-columns: 1fr; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyUs {
  protected readonly i18n = inject(I18nService);
}
