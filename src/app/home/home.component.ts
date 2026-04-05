import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="home">
      <span>DM</span>
    </div>
  `,
  styles: [`
    .home {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      background: #000;
    }
    span {
      font-family: 'Montserrat', sans-serif;
      font-size: 6rem;
      font-weight: 800;
      color: #fff;
      letter-spacing: 0.1em;
    }
  `]
})
export class HomeComponent {}
