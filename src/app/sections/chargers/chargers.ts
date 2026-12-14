import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-chargers',
  imports: [RevealDirective],
  template: `
    <section class="charger-section" id="chargers">
      <div class="section-tag">{{ i18n.t().chargers.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().chargers.titleLine1 }}<br />{{ i18n.t().chargers.titleLine2 }}
      </h2>
      <p class="section-sub">{{ i18n.t().chargers.sub }}</p>

      <div class="charger-grid">
        @for (c of i18n.t().chargers.items; track c.cls; let i = $index) {
          <article class="charger-card" [class]="c.cls" appReveal [revealDelay]="i * 60">
            <div class="charger-dot"></div>
            <h3>{{ c.title }}</h3>
            <div class="kw">{{ c.kw }}</div>
            <div class="kw-label">{{ i18n.t().chargers.kwLabel }}</div>
            <p>{{ c.text }}</p>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .charger-section { background: var(--surface-alt); border-top: 1px solid var(--border); }
    .charger-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 64px;
    }
    .charger-card {
      border-radius: 16px;
      padding: 32px 24px;
      position: relative;
      overflow: hidden;
      border: 1px solid transparent;
      transition: transform 0.2s, box-shadow 0.2s, opacity 0.6s ease;
    }
    .charger-card.visible:hover { transform: translateY(-4px); }
    .ultra { background: rgba(239, 68, 68, 0.08); border-color: rgba(239, 68, 68, 0.2); }
    .ultra:hover { box-shadow: 0 20px 60px rgba(239, 68, 68, 0.12); }
    .fast { background: rgba(59, 130, 246, 0.08); border-color: rgba(59, 130, 246, 0.2); }
    .fast:hover { box-shadow: 0 20px 60px rgba(59, 130, 246, 0.12); }
    .standard { background: rgba(26, 255, 140, 0.06); border-color: rgba(26, 255, 140, 0.15); }
    .standard:hover { box-shadow: 0 20px 60px rgba(26, 255, 140, 0.08); }
    .ac { background: rgba(168, 85, 247, 0.08); border-color: rgba(168, 85, 247, 0.2); }
    .ac:hover { box-shadow: 0 20px 60px rgba(168, 85, 247, 0.12); }

    .charger-dot { width: 14px; height: 14px; border-radius: 50%; margin-bottom: 20px; }
    .ultra .charger-dot { background: var(--red); box-shadow: 0 0 16px rgba(239, 68, 68, 0.5); }
    .fast .charger-dot { background: var(--blue); box-shadow: 0 0 16px rgba(59, 130, 246, 0.5); }
    .standard .charger-dot { background: var(--green); box-shadow: 0 0 16px rgba(26, 255, 140, 0.4); }
    .ac .charger-dot { background: var(--purple); box-shadow: 0 0 16px rgba(168, 85, 247, 0.5); }

    h3 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 16px;
      letter-spacing: -0.2px;
      margin-bottom: 8px;
    }
    .kw {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 32px;
      letter-spacing: -1px;
      margin-bottom: 4px;
    }
    .ultra .kw { color: var(--red); }
    .fast .kw { color: var(--blue); }
    .standard .kw { color: var(--green); }
    .ac .kw { color: var(--purple); }
    .kw-label { font-size: 12px; color: var(--text-muted); margin-bottom: 16px; }
    p { font-size: 13px; color: var(--text-secondary); line-height: 1.55; font-weight: 300; }

    @media (max-width: 900px) { .charger-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 520px) { .charger-grid { grid-template-columns: 1fr; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chargers {
  protected readonly i18n = inject(I18nService);
}
