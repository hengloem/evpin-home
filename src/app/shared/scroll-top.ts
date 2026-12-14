import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-scroll-top',
  template: `
    <button
      type="button"
      class="scroll-top-btn"
      [class.visible]="visible()"
      [style.--footer-offset.px]="footerOffset()"
      aria-label="Scroll to top"
      title="Back to top"
      (click)="scrollToTop()"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 15l-6-6-6 6"></path>
      </svg>
    </button>
  `,
  styles: `
    .scroll-top-btn {
      position: fixed;
      right: 24px;
      bottom: calc(24px + var(--footer-offset, 0px));
      z-index: 850;
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: var(--card-bg);
      color: var(--green);
      border: 1px solid rgba(26, 255, 140, 0.35);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transform: translateY(14px);
      transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease, background 0.2s, color 0.2s;
    }
    .scroll-top-btn.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .scroll-top-btn:hover {
      background: var(--green);
      color: var(--green-on-accent);
      transform: translateY(-2px);
    }
    @media (max-width: 600px) {
      .scroll-top-btn {
        right: 16px;
        bottom: calc(16px + var(--footer-offset, 0px));
        width: 42px;
        height: 42px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'updatePosition()',
    '(window:resize)': 'updatePosition()',
  },
})
export class ScrollTop {
  protected readonly visible = signal(false);
  protected readonly footerOffset = signal(0);

  updatePosition(): void {
    this.visible.set(window.scrollY > 400);

    const footer = document.querySelector('footer');
    if (footer) {
      const overlap = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
      this.footerOffset.set(Math.round(overlap));
    } else {
      this.footerOffset.set(0);
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
