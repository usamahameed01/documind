import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="app-header">
      <div class="logo">
        <div class="logo-mark">📄</div>
        <div class="logo-text">Docu<span>Mind</span></div>
      </div>
      <div class="header-right">
        <span class="header-label">AI PDF Assistant</span>
        <span class="status-dot"></span>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      height: 56px;
      background: rgba(17,17,17,0.6);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      position: sticky;
      top: 0;
      z-index: 100;
      flex-shrink: 0;
    }
    .logo { display: flex; align-items: center; gap: 8px; }
    .logo-mark {
      width: 28px; height: 28px;
      background: linear-gradient(135deg, #F59E0B, #D97706);
      box-shadow: 0 4px 12px rgba(245,158,11,0.3);
      border-radius: 6px;
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; flex-shrink: 0;
    }
    .logo-text {
      font-size: 15px; font-weight: 700;
      letter-spacing: -0.5px; color: var(--text);
    }
    .logo-text span { color: var(--accent); }
    .header-right { display: flex; align-items: center; gap: 10px; }
    .header-label {
      font-size: 10px; font-weight: 600;
      color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px;
    }
    .status-dot {
      width: 6px; height: 6px;
      background: var(--success);
      border-radius: 50%;
      box-shadow: 0 0 6px var(--success);
    }
  `]
})
export class HeaderComponent {}
