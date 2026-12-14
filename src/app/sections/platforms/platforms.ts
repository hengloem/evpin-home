import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-platforms',
  imports: [RevealDirective],
  template: `
    <section class="platforms-section">
      <div class="section-tag center">{{ i18n.t().platforms.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().platforms.titleLine1 }}<br />{{ i18n.t().platforms.titleLine2 }}
      </h2>

      <div class="platform-cards">
        @for (p of i18n.t().platforms.items; track p.name; let i = $index) {
          <div class="platform-card" appReveal [revealDelay]="i * 60">
            <div class="platform-icon" aria-hidden="true">{{ p.icon }}</div>
            <h3>{{ p.name }}</h3>
            <div class="platform-badge">{{ p.badge }}</div>
            <p>{{ p.lines[0] }}<br />{{ p.lines[1] }}</p>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .platforms-section {
      background: var(--surface-alt);
      border-top: 1px solid var(--border);
      text-align: center;
    }
    .platform-cards {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 64px;
      flex-wrap: wrap;
    }
    .platform-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 36px 40px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      min-width: 180px;
      transition: transform 0.2s, border-color 0.2s, opacity 0.6s ease;
    }
    .platform-card.visible:hover { transform: translateY(-4px); border-color: rgba(26, 255, 140, 0.25); }
    .platform-icon { font-size: 40px; }
    h3 { font-family: var(--font-display); font-size: 16px; font-weight: 700; }
    .platform-badge {
      font-size: 11px;
      padding: 3px 10px;
      border-radius: 100px;
      background: rgba(26, 255, 140, 0.1);
      color: var(--green);
      border: 1px solid rgba(26, 255, 140, 0.2);
    }
    p { font-size: 13px; color: var(--text-muted); margin-top: 8px; line-height: 1.5; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Platforms {
  protected readonly i18n = inject(I18nService);
}
