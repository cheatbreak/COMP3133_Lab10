import { Component } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="page">
      <div class="card">
        <h1>Angular Multi Environment Demo</h1>
        <p class="subtitle">This demo shows how TEST, UAT, and PROD values change using Angular environment file replacements.</p>

        <div class="grid">
          <div class="item">
            <span>Current Environment</span>
            <strong>{{ env.name }}</strong>
          </div>
          <div class="item">
            <span>Production Mode</span>
            <strong>{{ env.production }}</strong>
          </div>
          <div class="item">
            <span>API URL</span>
            <strong>{{ env.apiUrl }}</strong>
          </div>
          <div class="item">
            <span>Feature Flag</span>
            <strong>{{ env.featureFlag }}</strong>
          </div>
        </div>

        <div class="commands">
          <h2>Run Commands</h2>
          <ul>
            <li><code>npm run start:test</code></li>
            <li><code>npm run start:uat</code></li>
            <li><code>npm run start:prod</code></li>
          </ul>

          <h2>Build Commands</h2>
          <ul>
            <li><code>npm run build:test</code></li>
            <li><code>npm run build:uat</code></li>
            <li><code>npm run build:prod</code></li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }

      .card {
        width: 100%;
        max-width: 900px;
        background: #ffffff;
        border-radius: 18px;
        padding: 32px;
        box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
      }

      h1 {
        margin: 0 0 12px;
        font-size: 34px;
        color: #15223d;
      }

      h2 {
        margin: 28px 0 12px;
        font-size: 20px;
        color: #1f3768;
      }

      .subtitle {
        margin: 0 0 24px;
        color: #4b5f85;
        line-height: 1.6;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px;
      }

      .item {
        background: #f6f9ff;
        border: 1px solid #d9e6ff;
        border-radius: 14px;
        padding: 18px;
      }

      .item span {
        display: block;
        font-size: 13px;
        color: #5f739d;
        margin-bottom: 8px;
      }

      .item strong {
        display: block;
        color: #0f172a;
        font-size: 18px;
        word-break: break-word;
      }

      ul {
        margin: 0;
        padding-left: 20px;
      }

      li {
        margin-bottom: 8px;
        color: #22314f;
      }

      code {
        background: #eff4ff;
        padding: 2px 8px;
        border-radius: 8px;
      }
    `
  ]
})
export class App {
  env = environment;
}
