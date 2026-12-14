import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-founder',
  imports: [RevealDirective],
  template: `
    <section class="founder-section" id="founder">
      <div class="section-tag">{{ i18n.t().founder.tag }}</div>
      <h2 class="section-title">{{ i18n.t().founder.title }}</h2>

      <div class="founder-card" appReveal>
        <div class="founder-portrait">
          <div class="avatar-ring">
            <img
              src="founder.jpg"
              [alt]="i18n.t().founder.name"
              class="avatar-photo"
              loading="lazy"
            />
          </div>
          <div class="founder-meta">
            <h3>{{ i18n.t().founder.name }}</h3>
            <div class="founder-role">{{ i18n.t().founder.role }}</div>
            <div class="founder-loc">📍 {{ i18n.t().founder.location }}</div>
          </div>
        </div>

        <div class="founder-story">
          <blockquote class="founder-quote">{{ i18n.t().founder.quote }}</blockquote>
          <p class="founder-bio">{{ i18n.t().founder.bio }}</p>
          <div class="founder-tags">
            @for (area of i18n.t().founder.focusAreas; track area) {
              <span class="founder-tag">{{ area }}</span>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .founder-section {
      background: var(--surface-alt);
      border-top: 1px solid var(--border);
    }
    .founder-card {
      margin-top: 48px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 48px;
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 48px;
      align-items: center;
      position: relative;
      overflow: hidden;
    }
    .founder-card::before {
      content: '';
      position: absolute;
      width: 420px;
      height: 420px;
      background: radial-gradient(ellipse, rgba(26, 255, 140, 0.06) 0%, transparent 70%);
      top: -120px;
      left: -80px;
      pointer-events: none;
    }
    .founder-portrait {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 18px;
      position: relative;
    }
    .avatar-ring {
      width: 148px;
      height: 148px;
      border-radius: 50%;
      padding: 4px;
      background: linear-gradient(135deg, var(--green), rgba(59, 130, 246, 0.6));
      box-shadow: 0 0 40px rgba(26, 255, 140, 0.15);
    }
    .avatar-photo {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      object-position: center top;
      display: block;
      background: var(--input-bg);
    }
    .founder-meta h3 {
      font-family: var(--font-display);
      font-size: 20px;
      font-weight: 800;
      letter-spacing: -0.4px;
      margin-bottom: 4px;
    }
    .founder-role { font-size: 13px; color: var(--green); margin-bottom: 6px; }
    .founder-loc { font-size: 12px; color: var(--text-muted); }
    .founder-story {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .founder-quote {
      font-family: var(--font-display);
      font-size: clamp(19px, 2.1vw, 24px);
      font-weight: 600;
      line-height: 1.45;
      letter-spacing: -0.4px;
      color: var(--white);
      border-left: 3px solid var(--green);
      padding-left: 20px;
    }
    .founder-bio {
      font-size: 15px;
      color: var(--text-secondary);
      line-height: 1.75;
      font-weight: 300;
    }
    .founder-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
    .founder-tag {
      font-size: 12px;
      padding: 5px 12px;
      border-radius: 100px;
      background: var(--subtle-bg);
      border: 1px solid var(--border);
      color: var(--text-secondary);
    }
    @media (max-width: 900px) {
      .founder-card {
        grid-template-columns: 1fr;
        padding: 32px 24px;
        gap: 28px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Founder {
  protected readonly i18n = inject(I18nService);
}
