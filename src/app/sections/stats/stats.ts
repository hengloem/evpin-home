import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { StationsService } from '../../services/stations.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-stats',
  imports: [RevealDirective],
  template: `
    <div class="stats-bar">
      @for (stat of stats(); track stat.label; let i = $index) {
        <div class="stat-item" appReveal [revealDelay]="i * 60">
          <div class="stat-num">
            {{ stat.num }}
            @if (stat.unit) {
              <span class="unit">{{ stat.unit }}</span>
            }
          </div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      }
    </div>
  `,
  styles: `
    .stats-bar {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      padding: 32px 48px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
    .stat-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 0 40px;
      border-right: 1px solid var(--border);
    }
    .stat-item:first-child { padding-left: 0; }
    .stat-item:last-child { border-right: none; }
    .stat-num {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 36px;
      letter-spacing: -1.5px;
      display: flex;
      align-items: baseline;
    }
    .stat-num .unit { color: var(--green); font-size: 24px; }
    .stat-label { font-size: 13px; color: var(--text-muted); font-weight: 300; }
    @media (max-width: 900px) {
      .stats-bar { grid-template-columns: repeat(2, 1fr); padding: 32px 24px; gap: 24px; }
      .stat-item { padding: 0 24px; }
      .stat-item:nth-child(2n) { border-right: none; }
      .stat-item:nth-child(2n + 1) { padding-left: 0; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stats {
  private readonly stationsService = inject(StationsService);
  private readonly i18n = inject(I18nService);

  protected readonly stats = computed(() => {
    const labels = this.i18n.t().stats;
    return [
      { num: String(this.stationsService.totalStations()), unit: '+', label: labels.stationsLabel },
      { num: String(this.stationsService.totalRegions()), unit: '', label: labels.provincesLabel },
      { num: '2', unit: '', label: labels.languagesLabel },
      { num: '0', unit: '$', label: labels.freeLabel },
    ];
  });
}
