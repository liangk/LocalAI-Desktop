import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNav } from './components/side-nav/side-nav';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideNav, MatButtonModule, MatToolbarModule, MatIconModule, MatSidenavModule, MatListModule],
  styleUrls: ['./app.scss'],
  template: `
    <side-nav></side-nav>
    <main class="main_content">
      <router-outlet></router-outlet>
    </main>
  `
})
export class App {
  protected readonly title = signal('localAI Desktop');
}
