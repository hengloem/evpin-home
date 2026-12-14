import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-privacy',
  imports: [RevealDirective],
  template: `
    <section class="privacy-section" id="privacy">
      <div class="section-tag">{{ i18n.t().privacy.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().privacy.titleLine1 }}<br />{{ i18n.t().privacy.titleLine2 }}
      </h2>

      <div class="privacy-grid">
        <div class="privacy-items">
          @for (item of i18n.t().privacy.items; track item.icon; let i = $index) {
            <div class="privacy-item" appReveal [revealDelay]="i * 60">
              <div class="privacy-icon" aria-hidden="true">{{ item.icon }}</div>
              <div>
                <h4>{{ item.title }}</h4>
                <p>{{ item.text }}</p>
              </div>
            </div>
          }
        </div>

        <div class="privacy-visual" appReveal>
          <span class="privacy-shield" aria-hidden="true">🛡️</span>
          <h3>
            {{ i18n.t().privacy.visualTitleLine1 }}<br />{{ i18n.t().privacy.visualTitleLine2 }}
          </h3>
          <p>{{ i18n.t().privacy.visualBody }}</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .privacy-section { background: var(--black); border-top: 1px solid var(--border); }
    .privacy-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      margin-top: 64px;
      align-items: center;
    }
    .privacy-items { display: flex; flex-direction: column; gap: 20px; }
    .privacy-item {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      padding: 20px;
      background: var(--card-bg);
      border-radius: 12px;
      border: 1px solid var(--border);
      transition: border-color 0.2s, opacity 0.6s ease, transform 0.6s ease;
    }
    .privacy-item:hover { border-color: rgba(26, 255, 140, 0.15); }
    .privacy-icon { font-size: 20px; flex-shrink: 0; margin-top: 2px; }
    h4 { font-family: var(--font-display); font-size: 14px; font-weight: 700; margin-bottom: 4px; }
    .privacy-item p { font-size: 13px; color: var(--text-secondary); line-height: 1.55; font-weight: 300; }

    .privacy-visual {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 40px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .privacy-visual::before {
      content: '';
      position: absolute;
      width: 300px;
      height: 300px;
      background: radial-gradient(ellipse, rgba(26, 255, 140, 0.06) 0%, transparent 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
    .privacy-shield { font-size: 80px; display: block; margin-bottom: 20px; position: relative; }
    h3 {
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin-bottom: 10px;
      position: relative;
    }
    .privacy-visual p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.6;
      font-weight: 300;
      position: relative;
    }
    @media (max-width: 900px) { .privacy-grid { grid-template-columns: 1fr; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Privacy {
  protected readonly i18n = inject(I18nService);
}
