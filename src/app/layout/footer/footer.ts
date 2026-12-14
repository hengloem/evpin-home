import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="footer-top">
        <a class="footer-logo" href="#" aria-label="EVPin home">
          <img src="evpin-logo.png" alt="EVPin" height="38" />
          <span>EVPin</span>
        </a>
        <ul class="footer-links">
          @for (link of i18n.t().footer.links; track link.href) {
            <li><a [href]="link.href">{{ link.label }}</a></li>
          }
        </ul>
      </div>

      <div class="footer-bottom">
        <div class="footer-copy">© {{ year }} {{ i18n.t().footer.rights }}</div>
        <div class="footer-credit">
          {{ i18n.lang() === 'km' ? 'អភិវឌ្ឍដោយ' : 'Developed by' }}
          <strong><a href="https://loemheng.com/home" target="_blank" rel="noopener noreferrer">Heng LOEM</a></strong>
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer {
      border-top: 1px solid var(--border);
      padding: 48px 48px 32px;
      background: var(--black);
      display: flex;
      flex-direction: column;
      gap: 28px;
    }
    .footer-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .footer-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--white);
      font-family: var(--font-brand);
      font-weight: 400;
      font-size: 18px;
      letter-spacing: 0.02em;
    }
    .footer-logo img {
      height: 38px;
      width: auto;
      display: block;
    }
    .footer-links {
      display: flex;
      gap: 28px;
      list-style: none;
    }
    .footer-links a {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 13px;
      transition: color 0.2s;
    }
    .footer-links a:hover {
      color: var(--white);
    }
    .footer-bottom {
      border-top: 1px solid var(--border);
      padding-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      font-size: 13px;
      color: var(--text-muted);
    }
    .footer-credit strong {
      color: var(--white);
      font-weight: 600;
    }
    .footer-credit a {
      color: inherit;
      text-decoration: none;
      transition: color 0.2s;
    }
    .footer-credit a:hover {
      color: var(--green);
    }
    @media (max-width: 900px) {
      footer {
        padding: 40px 24px 28px;
      }
      .footer-top,
      .footer-bottom {
        flex-direction: column;
        text-align: center;
      }
      .footer-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 16px 22px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly i18n = inject(I18nService);
  protected readonly year = new Date().getFullYear();
}
