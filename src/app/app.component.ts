import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="min-height: 100vh; background-color: #f5f5f5;">
      <header style="background: white; padding: 20px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 0;">
        <h1 style="margin: 0; color: #172b4d; font-size: 24px; font-weight: 600;">Data Selection Interface</h1>
        <p style="margin: 8px 0 0 0; color: #6b7280; font-size: 14px;">Select tables and columns for data preview</p>
      </header>
      <app-data-selection></app-data-selection>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'angular-data-app';
}