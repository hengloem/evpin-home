import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-corporate',
  imports: [RevealDirective],
  template: `
    <section class="corporate-section" id="corporate">
      <div class="section-tag">{{ i18n.t().corporate.tag }}</div>
      <h2 class="section-title">{{ i18n.t().corporate.title }}</h2>
      <p class="section-sub">{{ i18n.t().corporate.sub }}</p>

      <div class="corporate-grid">
        <div class="tracks-col">
          @for (t of i18n.t().corporate.tracks; track t.title; let i = $index) {
            <div class="track-card" appReveal [revealDelay]="i * 50">
              <div class="track-icon" aria-hidden="true">{{ t.icon }}</div>
              <div>
                <h4>{{ t.title }}</h4>
                <p>{{ t.text }}</p>
              </div>
            </div>
          }

          <div class="direct-contact" appReveal [revealDelay]="220">
            <div class="dc-label">{{ i18n.t().corporate.directLabel }}</div>
            <div class="dc-row">
              <a href="mailto:partners@evpin.site">✉️ partners&#64;evpin.site</a>
              <span>📍 {{ i18n.t().corporate.location }}</span>
            </div>
          </div>
        </div>

        <div class="inquiry-card" appReveal [revealDelay]="100">
          @if (submitted()) {
            <div class="success-box" role="status">
              <div class="success-icon">✓</div>
              <h3>{{ i18n.t().corporate.successTitle }}</h3>
              <p>
                {{ i18n.t().corporate.successBodyPrefix }} <strong>{{ fullName() }}</strong>.
                {{ i18n.t().corporate.successBodyMid }} <strong>partners&#64;evpin.site</strong>.
              </p>
              <div class="success-actions">
                <a class="btn-primary" [href]="mailtoHref()">
                  {{ i18n.t().corporate.openEmailBtn }}
                </a>
                <button type="button" class="btn-secondary" (click)="copyDetails()">
                  {{
                    copied()
                      ? (i18n.lang() === 'km' ? '✓ បានចម្លង' : '✓ Copied')
                      : (i18n.lang() === 'km' ? 'ចម្លងសារ' : 'Copy Details')
                  }}
                </button>
                <button type="button" class="btn-secondary" (click)="reset()">
                  {{ i18n.t().corporate.sendAnotherBtn }}
                </button>
              </div>
            </div>
          } @else {
            <h3>{{ i18n.t().corporate.formTitle }}</h3>
            <p class="form-sub">{{ i18n.t().corporate.formSub }}</p>

            <form (submit)="onSubmit($event)" novalidate>
              <div class="form-row">
                <div class="field">
                  <label for="corp-name">{{ i18n.t().corporate.nameLabel }}</label>
                  <input
                    id="corp-name"
                    type="text"
                    required
                    maxlength="120"
                    [placeholder]="i18n.t().corporate.namePlaceholder"
                    [value]="fullName()"
                    (input)="fullName.set($any($event.target).value)"
                  />
                </div>
                <div class="field">
                  <label for="corp-org">{{ i18n.t().corporate.companyLabel }}</label>
                  <input
                    id="corp-org"
                    type="text"
                    required
                    maxlength="120"
                    [placeholder]="i18n.t().corporate.companyPlaceholder"
                    [value]="company()"
                    (input)="company.set($any($event.target).value)"
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="field">
                  <label for="corp-email">{{ i18n.t().corporate.emailLabel }}</label>
                  <input
                    id="corp-email"
                    type="email"
                    required
                    maxlength="180"
                    placeholder="you@company.com"
                    [value]="email()"
                    (input)="email.set($any($event.target).value)"
                  />
                </div>
                <div class="field">
                  <label for="corp-phone">{{ i18n.t().corporate.phoneLabel }}</label>
                  <input
                    id="corp-phone"
                    type="tel"
                    maxlength="40"
                    placeholder="+855 12 345 678"
                    [value]="phone()"
                    (input)="phone.set($any($event.target).value)"
                  />
                </div>
              </div>

              <div class="field">
                <label for="corp-type">{{ i18n.t().corporate.typeLabel }}</label>
                <select
                  id="corp-type"
                  [value]="selectedTypeIndex()"
                  (change)="selectedTypeIndex.set(+$any($event.target).value)"
                >
                  @for (type of i18n.t().corporate.inquiryTypes; track type; let idx = $index) {
                    <option [value]="idx">{{ type }}</option>
                  }
                </select>
              </div>

              <div class="field">
                <label for="corp-msg">{{ i18n.t().corporate.messageLabel }}</label>
                <textarea
                  id="corp-msg"
                  rows="4"
                  required
                  maxlength="2000"
                  [placeholder]="i18n.t().corporate.messagePlaceholder"
                  [value]="message()"
                  (input)="message.set($any($event.target).value)"
                ></textarea>
              </div>

              @if (errorKey()) {
                <div class="form-error" role="alert">
                  {{
                    errorKey() === 'email'
                      ? i18n.t().corporate.errorEmail
                      : i18n.t().corporate.errorRequired
                  }}
                </div>
              }

              <button type="submit" class="btn-primary submit-btn">
                {{ i18n.t().corporate.submitBtn }}
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .corporate-section {
      background: var(--surface-alt);
      border-top: 1px solid var(--border);
    }
    .corporate-grid {
      display: grid;
      grid-template-columns: 1fr 1.15fr;
      gap: 36px;
      margin-top: 56px;
      align-items: start;
    }
    .tracks-col { display: flex; flex-direction: column; gap: 14px; }
    .track-card {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      padding: 20px 22px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 14px;
      transition: border-color 0.2s, opacity 0.6s ease, transform 0.6s ease;
    }
    .track-card:hover { border-color: rgba(26, 255, 140, 0.22); }
    .track-icon { font-size: 22px; flex-shrink: 0; margin-top: 2px; }
    .track-card h4 {
      font-family: var(--font-display);
      font-size: 15px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .track-card p {
      font-size: 13px;
      color: var(--text-secondary);
      line-height: 1.55;
      font-weight: 300;
    }
    .direct-contact {
      margin-top: 6px;
      padding: 20px 22px;
      background: rgba(26, 255, 140, 0.04);
      border: 1px solid rgba(26, 255, 140, 0.18);
      border-radius: 14px;
    }
    .dc-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--green);
      font-weight: 600;
      margin-bottom: 8px;
    }
    .dc-row {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
      font-size: 13px;
      color: var(--text-secondary);
    }
    .dc-row a { color: var(--white); text-decoration: none; }
    .dc-row a:hover { color: var(--green); }

    .inquiry-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 36px;
    }
    .inquiry-card h3 {
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin-bottom: 6px;
    }
    .form-sub {
      font-size: 14px;
      color: var(--text-secondary);
      font-weight: 300;
      margin-bottom: 24px;
    }
    form { display: flex; flex-direction: column; gap: 16px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    label { font-size: 12px; color: var(--text-secondary); font-weight: 500; }
    input,
    select,
    textarea {
      width: 100%;
      background: var(--input-bg);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 11px 14px;
      color: var(--white);
      font-family: inherit;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }
    input::placeholder,
    textarea::placeholder { color: var(--text-muted); }
    input:focus,
    select:focus,
    textarea:focus { border-color: rgba(26, 255, 140, 0.45); }
    select option { background: var(--card-bg); color: var(--white); }
    textarea { resize: vertical; min-height: 96px; }
    .form-error {
      font-size: 13px;
      color: #f87171;
      background: rgba(239, 68, 68, 0.08);
      border: 1px solid rgba(239, 68, 68, 0.25);
      border-radius: 8px;
      padding: 10px 12px;
    }
    .submit-btn { justify-content: center; width: 100%; margin-top: 4px; }
    .success-box {
      text-align: center;
      padding: 24px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
    .success-icon {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: rgba(26, 255, 140, 0.12);
      border: 1px solid rgba(26, 255, 140, 0.35);
      color: var(--green);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      font-weight: 800;
    }
    .success-box p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.65;
      max-width: 380px;
    }
    .success-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 8px;
    }
    @media (max-width: 900px) {
      .corporate-grid,
      .form-row { grid-template-columns: 1fr; }
      .inquiry-card { padding: 28px 20px; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Corporate {
  protected readonly i18n = inject(I18nService);

  protected readonly fullName = signal('');
  protected readonly company = signal('');
  protected readonly email = signal('');
  protected readonly phone = signal('');
  protected readonly selectedTypeIndex = signal(0);
  protected readonly message = signal('');
  protected readonly errorKey = signal<'required' | 'email' | ''>('');
  protected readonly submitted = signal(false);
  protected readonly copied = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.fullName().trim() || !this.company().trim() || !this.email().trim() || !this.message().trim()) {
      this.errorKey.set('required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim())) {
      this.errorKey.set('email');
      return;
    }
    this.errorKey.set('');
    this.submitted.set(true);
  }

  protected formattedBody(): string {
    const typeLabel = this.i18n.t().corporate.inquiryTypes[this.selectedTypeIndex()] ?? '';
    return `Name: ${this.fullName()}\nCompany: ${this.company()}\nEmail: ${this.email()}\nPhone/Telegram: ${this.phone() || 'N/A'}\nInquiry Type: ${typeLabel}\n\nMessage:\n${this.message()}`;
  }

  protected mailtoHref(): string {
    const typeLabel = this.i18n.t().corporate.inquiryTypes[this.selectedTypeIndex()] ?? '';
    const subject = encodeURIComponent(`[EVPin Corporate] ${typeLabel} — ${this.company()}`);
    const body = encodeURIComponent(this.formattedBody());
    return `mailto:partners@evpin.site?subject=${subject}&body=${body}`;
  }

  protected copyDetails(): void {
    navigator.clipboard?.writeText(this.formattedBody()).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    });
  }

  protected reset(): void {
    this.fullName.set('');
    this.company.set('');
    this.email.set('');
    this.phone.set('');
    this.selectedTypeIndex.set(0);
    this.message.set('');
    this.errorKey.set('');
    this.copied.set(false);
    this.submitted.set(false);
  }
}
