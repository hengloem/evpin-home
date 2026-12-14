import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-how-it-works',
  imports: [RevealDirective],
  template: `
    <section class="how-section" id="how">
      <div class="section-tag">{{ i18n.t().how.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().how.titleLine1 }}<br />{{ i18n.t().how.titleLine2 }}
      </h2>

      <ol class="steps">
        @for (step of i18n.t().how.steps; track $index; let i = $index) {
          <li class="step" appReveal [revealDelay]="i * 60">
            <div class="step-num">{{ i + 1 }}</div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .how-section { background: var(--black); border-top: 1px solid var(--border); }
    .steps {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      margin-top: 64px;
      position: relative;
    }
    .steps::before {
      content: '';
      position: absolute;
      top: 28px;
      left: 80px;
      right: 80px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--border), var(--border), var(--border), transparent);
    }
    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 0 24px;
      position: relative;
      z-index: 1;
    }
    .step-num {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--card-bg);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 18px;
      color: var(--green);
      margin-bottom: 24px;
      position: relative;
    }
    .step-num::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 1px dashed rgba(26, 255, 140, 0.2);
    }
    h3 {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.2px;
      margin-bottom: 10px;
    }
    p { font-size: 13px; color: var(--text-secondary); line-height: 1.6; font-weight: 300; }
    @media (max-width: 900px) {
      .steps { grid-template-columns: repeat(2, 1fr); gap: 32px; }
      .steps::before { display: none; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowItWorks {
  protected readonly i18n = inject(I18nService);
}
