import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-download-cta',
  template: `
    <section class="cta-section" id="download">
      <h2>{{ i18n.t().download.title }}</h2>
      <p>{{ i18n.t().download.sub }}</p>
      <div class="cta-actions">
        @for (d of i18n.t().download.items; track d.store) {
          <a class="download-btn" [href]="d.href">
            <div class="store-icon" aria-hidden="true">{{ d.icon }}</div>
            <div class="store-info">
              <small>{{ d.small }}</small>
              <strong>{{ d.store }}</strong>
            </div>
          </a>
        }
      </div>
    </section>
  `,
  styles: `
    .cta-section {
      background: var(--black);
      border-top: 1px solid var(--border);
      padding: 120px 48px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .cta-section::before {
      content: '';
      position: absolute;
      width: 600px;
      height: 400px;
      background: radial-gradient(ellipse, rgba(26, 255, 140, 0.07) 0%, transparent 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    h2 {
      font-family: var(--font-display);
      font-size: clamp(36px, 5vw, 64px);
      font-weight: 800;
      letter-spacing: -2px;
      margin-bottom: 20px;
      position: relative;
    }
    p {
      font-size: 17px;
      color: var(--text-secondary);
      margin-bottom: 48px;
      font-weight: 300;
      position: relative;
    }
    .cta-actions {
      display: flex;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
      position: relative;
    }
    .download-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 28px;
      border-radius: 12px;
      border: 1px solid var(--border-strong);
      background: var(--card-bg);
      color: var(--white);
      transition: border-color 0.2s, background 0.2s, transform 0.15s;
      text-decoration: none;
    }
    .download-btn:hover {
      border-color: rgba(26, 255, 140, 0.3);
      background: rgba(26, 255, 140, 0.05);
      transform: translateY(-2px);
    }
    .store-icon { font-size: 24px; }
    .store-info { text-align: left; }
    small {
      font-size: 10px;
      color: var(--text-muted);
      display: block;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    strong { font-family: var(--font-display); font-size: 16px; font-weight: 700; }
    @media (max-width: 900px) { .cta-section { padding: 80px 24px; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadCta {
  protected readonly i18n = inject(I18nService);
}
