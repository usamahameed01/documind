import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="app-header">
      <div class="logo">
        <span class="logo-icon">📜</span>
        <div class="logo-text">
          <span class="logo-docu">Docu</span><span class="logo-mind">Mind</span>
        </div>
      </div>
      <div class="logo-badge">AI-Powered PDF Assistant</div>
    </header>
  `,
  styles: [`
    .app-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      height: 60px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-icon { font-size: 20px; }
    .logo-text { font-family: 'DM Serif Display', serif; font-size: 20px; font-weight: 700; letter-spacing: -0.3px; }
    .logo-docu { color: var(--text); }
    .logo-mind { color: var(--accent); }
    .logo-badge {
      font-size: 11px;
      font-weight: 500;
      background: var(--accent-dim);
      color: var(--accent);
      border: 1px solid var(--accent-glow);
      padding: 3px 10px;
      border-radius: 20px;
    }
  `]
})
export class HeaderComponent {}
