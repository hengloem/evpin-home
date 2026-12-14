import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { StationsService } from '../../services/stations.service';

@Component({
  selector: 'app-operators',
  template: `
    @if (stationsService.operators().length) {
      <div class="operators-bar" aria-label="Charging networks covered">
        <div class="op-label">
          {{
            i18n.lang() === 'km'
              ? 'បណ្តាញស្ថានីយ៍ដែលគ្របដណ្តប់'
              : 'Networks Mapped Across Cambodia'
          }}
        </div>
        <div class="op-chips">
          @for (op of stationsService.operators(); track op.name) {
            <button
              type="button"
              class="op-chip"
              (click)="stationsService.focusOperator(op.name)"
            >
              <span class="op-name">{{ op.name }}</span>
              <span class="op-count">{{ op.count }}</span>
            </button>
          }
        </div>
      </div>
    }
  `,
  styles: `
    .operators-bar {
      padding: 24px 48px;
      background: var(--surface-alt);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .op-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--text-muted);
      font-weight: 600;
      white-space: nowrap;
    }
    .op-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .op-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 13px;
      border-radius: 999px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      font-family: var(--font-display);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s, transform 0.15s;
    }
    .op-chip:hover {
      border-color: var(--green);
      color: var(--white);
      transform: translateY(-1px);
    }
    .op-count {
      font-size: 10.5px;
      font-weight: 700;
      color: var(--green);
      background: rgba(26, 255, 140, 0.1);
      padding: 1px 6px;
      border-radius: 999px;
    }
    @media (max-width: 900px) {
      .operators-bar {
        padding: 20px 24px;
        gap: 14px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Operators {
  protected readonly stationsService = inject(StationsService);
  protected readonly i18n = inject(I18nService);
}
