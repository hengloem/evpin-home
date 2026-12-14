import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Station, TYPE_COLOR } from '../../data/stations';
import { I18nService } from '../../i18n/i18n.service';
import { StationsService } from '../../services/stations.service';

type PhoneTab = 'map' | 'charge' | 'community';

interface PhonePin {
  cls: string;
  station: Station;
  color: string;
}

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18nService);
  protected readonly stationsService = inject(StationsService);

  protected readonly activeTab = signal<PhoneTab>('map');
  protected readonly activePinIndex = signal(0);
  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private userInteracted = false;

  /** Pick up to 4 live stations (preferring one of each charger tier) for the interactive phone preview. */
  protected readonly phonePins = computed<PhonePin[]>(() => {
    const all = this.stationsService.stations();
    if (!all.length) return [];

    const tiers = ['ultra', 'fast', 'standard', 'ac'] as const;
    const picked: Station[] = [];
    for (const tier of tiers) {
      const match = all.find((s) => s.type === tier && !picked.includes(s));
      if (match) picked.push(match);
    }
    for (const s of all) {
      if (picked.length >= 4) break;
      if (!picked.includes(s)) picked.push(s);
    }

    const classes = ['pin-1', 'pin-2', 'pin-3', 'pin-4'];
    return picked.slice(0, 4).map((station, i) => ({
      cls: classes[i],
      station,
      color: TYPE_COLOR[station.type],
    }));
  });

  protected readonly activePin = computed<PhonePin | null>(() => {
    const pins = this.phonePins();
    if (!pins.length) return null;
    return pins[this.activePinIndex() % pins.length];
  });

  protected readonly reviews = computed(() =>
    this.i18n.lang() === 'km'
      ? [
          {
            user: 'សុខា ចាន់',
            station: 'BKK DC Fast Hub',
            stars: '★★★★★',
            text: 'សាកលឿន 120kW ស្អាត និងមានបុគ្គលិកជួយ ២៤ម៉ោង។',
            time: '២ ម៉ោងមុន',
          },
          {
            user: 'ដារ៉ា ពេជ្រ',
            station: 'Angkor Wat Road Fast Hub',
            stars: '★★★★★',
            text: 'ងាយស្រួលរកពេលធ្វើដំណើរទៅសៀមរាប ក្បាល CCS2 & GB/T ដំណើរការល្អ។',
            time: 'ម្សិលមិញ',
          },
        ]
      : [
          {
            user: 'Sokha Chan',
            station: 'BKK DC Fast Hub',
            stars: '★★★★★',
            text: 'Clean 120kW bay, instant CCS2 handshake and 24/7 access.',
            time: '2h ago',
          },
          {
            user: 'Dara Pich',
            station: 'Angkor Wat Road Fast Hub',
            stars: '★★★★★',
            text: 'Lifesaver on the Siem Reap trip — both GB/T and CCS2 working great.',
            time: 'Yesterday',
          },
        ],
  );

  ngOnInit(): void {
    this.autoTimer = setInterval(() => {
      if (!this.userInteracted && this.activeTab() === 'map') {
        this.activePinIndex.update((i) => (i + 1) % Math.max(this.phonePins().length, 1));
      }
    }, 4500);
  }

  ngOnDestroy(): void {
    if (this.autoTimer) clearInterval(this.autoTimer);
  }

  protected selectPin(index: number): void {
    this.userInteracted = true;
    this.activePinIndex.set(index);
  }

  protected selectTab(tab: PhoneTab): void {
    this.userInteracted = true;
    this.activeTab.set(tab);
  }

  protected navigateToActive(): void {
    const pin = this.activePin();
    if (pin) {
      this.stationsService.focusRegion(pin.station.region);
    } else {
      document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
