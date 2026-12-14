import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { StationsService } from '../../services/stations.service';

@Component({
  selector: 'app-regions',
  template: `
    <section class="regions-section" id="regions">
      <div class="section-tag">{{ i18n.t().regions.tag }}</div>
      <h2 class="section-title">
        {{ i18n.t().regions.titleLine1 }}<br />{{ i18n.t().regions.titleLine2 }}
      </h2>
      <p class="section-sub">{{ i18n.t().regions.sub }}</p>

      <ul class="regions-grid">
        @for (r of stationsService.regions(); track r.name) {
          <li>
            <button
              type="button"
              class="region-chip"
              [class.featured]="r.featured"
              (click)="stationsService.focusRegion(r.name)"
            >
              <span class="dot"></span>
              @if (i18n.lang() === 'km' && r.khmer) {
                <span class="khmer" lang="km">{{ r.khmer }}</span>
                <span class="sub-en">{{ r.name }}</span>
              } @else {
                <span>{{ r.name }}</span>
                @if (r.khmer) {
                  <span class="khmer sub-km" lang="km">{{ r.khmer }}</span>
                }
              }
              <span class="count">{{ r.count }}</span>
            </button>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .regions-section { background: var(--surface-alt); border-top: 1px solid var(--border); }
    .regions-grid {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 48px;
    }
    .region-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 100px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      font-size: 14px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s, background 0.2s, transform 0.15s;
    }
    .region-chip:hover {
      border-color: rgba(26, 255, 140, 0.35);
      color: var(--white);
      background: rgba(26, 255, 140, 0.06);
      transform: translateY(-1px);
    }
    .region-chip.featured { border-color: rgba(26, 255, 140, 0.35); color: var(--white); }
    .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); flex-shrink: 0; }
    .sub-km,
    .sub-en { font-size: 12px; color: var(--text-muted); }
    .count {
      font-family: var(--font-display);
      font-size: 11px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 100px;
      background: rgba(26, 255, 140, 0.1);
      color: var(--green);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Regions {
  protected readonly stationsService = inject(StationsService);
  protected readonly i18n = inject(I18nService);
}
