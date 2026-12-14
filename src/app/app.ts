import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Footer } from './layout/footer/footer';
import { Navbar } from './layout/navbar/navbar';
import { About } from './sections/about/about';
import { Chargers } from './sections/chargers/chargers';
import { Corporate } from './sections/corporate/corporate';
import { DownloadCta } from './sections/download-cta/download-cta';
import { Features } from './sections/features/features';
import { Finder } from './sections/finder/finder';
import { Founder } from './sections/founder/founder';
import { Hero } from './sections/hero/hero';
import { HowItWorks } from './sections/how-it-works/how-it-works';
import { Operators } from './sections/operators/operators';
import { Platforms } from './sections/platforms/platforms';
import { Privacy } from './sections/privacy/privacy';
import { Regions } from './sections/regions/regions';
import { Stats } from './sections/stats/stats';
import { WhyUs } from './sections/why-us/why-us';
import { ScrollTop } from './shared/scroll-top';
import { StationsService } from './services/stations.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    Stats,
    Operators,
    About,
    Founder,
    WhyUs,
    Finder,
    Features,
    Chargers,
    HowItWorks,
    Regions,
    Privacy,
    Platforms,
    Corporate,
    DownloadCta,
    Footer,
    ScrollTop,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  private readonly stationsService = inject(StationsService);
  protected readonly theme = inject(ThemeService);

  ngOnInit(): void {
    void this.stationsService.load();
  }
}
