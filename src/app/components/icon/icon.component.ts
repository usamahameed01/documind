import { Component, Input } from '@angular/core';

export type IconName =
  | 'upload' | 'file' | 'send' | 'search' | 'panel' | 'close'
  | 'copy' | 'check' | 'refresh' | 'menu' | 'external' | 'alert';

/** Stroke icons from the DocuMind design, drawn with currentColor. */
@Component({
  selector: 'app-icon',
  standalone: true,
  host: { style: 'display:inline-flex;flex:none', 'aria-hidden': 'true' },
  template: `
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         [attr.stroke-width]="stroke" stroke-linecap="round" stroke-linejoin="round">
      @switch (name) {
        @case ('upload') { <path d="M12 16V4M7 9l5-5 5 5M5 20h14" /> }
        @case ('file') { <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /> }
        @case ('send') { <path d="M12 19V5M5 12l7-7 7 7" /> }
        @case ('search') { <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /> }
        @case ('panel') { <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M15 4v16" /> }
        @case ('close') { <path d="M6 6l12 12M18 6L6 18" /> }
        @case ('copy') { <rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /> }
        @case ('check') { <path d="M5 12l5 5L20 7" /> }
        @case ('refresh') { <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8" /><path d="M21 3v5h-5" /> }
        @case ('menu') { <path d="M4 7h16M4 12h16M4 17h10" /> }
        @case ('external') { <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /> }
        @case ('alert') { <circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.01" /> }
      }
    </svg>
  `
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
  @Input() size = 16;
  @Input() stroke = 1.75;
}
