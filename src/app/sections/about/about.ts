import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  template: `
    <section class="about-section" id="about">
      <div class="about-header">
        <div>
          <div class="section-tag">{{ i18n.t().about.tag }}</div>
          <h2 class="section-title">
            {{ i18n.t().about.titleLine1 }}<br />{{ i18n.t().about.titleLine2 }}
          </h2>
        </div>
        <p class="about-lead">{{ i18n.t().about.lead }}</p>
      </div>

      <div class="mv-grid">
        <article class="mv-card mission" appReveal>
          <div class="mv-badge">🎯 {{ i18n.t().about.missionTag }}</div>
          <h3>{{ i18n.t().about.missionTitle }}</h3>
          <p>{{ i18n.t().about.missionBody }}</p>
        </article>

        <article class="mv-card vision" appReveal [revealDelay]="80">
          <div class="mv-badge">🔭 {{ i18n.t().about.visionTag }}</div>
          <h3>{{ i18n.t().about.visionTitle }}</h3>
          <p>{{ i18n.t().about.visionBody }}</p>
        </article>
      </div>

      <div class="pillars-strip" appReveal [revealDelay]="140">
        @for (p of i18n.t().about.pillars; track p.label) {
          <div class="pillar-item">
            <span class="pillar-label">{{ p.label }}</span>
            <strong class="pillar-value">{{ p.value }}</strong>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .about-section {
      background: var(--black);
      border-top: 1px solid var(--border);
    }
    .about-header {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: end;
    }
    .about-lead {
      font-size: 16px;
      color: var(--text-secondary);
      line-height: 1.75;
      font-weight: 300;
    }
    .mv-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 56px;
    }
    .mv-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 40px 36px;
      position: relative;
      overflow: hidden;
      transition: border-color 0.25s, transform 0.25s, opacity 0.6s ease;
    }
    .mv-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at 0% 0%, rgba(26, 255, 140, 0.06) 0%, transparent 65%);
      pointer-events: none;
    }
    .mv-card.vision::before {
      background: radial-gradient(ellipse at 100% 0%, rgba(59, 130, 246, 0.07) 0%, transparent 65%);
    }
    .mv-card:hover { border-color: rgba(26, 255, 140, 0.25); }
    .mv-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      font-weight: 600;
      color: var(--green);
      padding: 5px 12px;
      border-radius: 100px;
      background: rgba(26, 255, 140, 0.08);
      border: 1px solid rgba(26, 255, 140, 0.2);
      margin-bottom: 22px;
      position: relative;
    }
    .vision .mv-badge {
      color: #7bb3fa;
      background: rgba(59, 130, 246, 0.1);
      border-color: rgba(59, 130, 246, 0.25);
    }
    .mv-card h3 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 24px;
      letter-spacing: -0.6px;
      line-height: 1.25;
      margin-bottom: 14px;
      position: relative;
    }
    .mv-card p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.7;
      font-weight: 300;
      position: relative;
    }
    .pillars-strip {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-top: 20px;
      padding: 24px 32px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
    }
    .pillar-item { display: flex; flex-direction: column; gap: 4px; }
    .pillar-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
    }
    .pillar-value {
      font-family: var(--font-display);
      font-size: 15px;
      font-weight: 700;
      color: var(--white);
    }
    @media (max-width: 900px) {
      .about-header,
      .mv-grid,
      .pillars-strip {
        grid-template-columns: 1fr;
        gap: 20px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly i18n = inject(I18nService);
}
