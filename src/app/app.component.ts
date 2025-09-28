import { Component } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { SharedLayoutComponent } from './features/common/shared-layout/shared-layout.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SharedLayoutComponent, RouterOutlet],
  providers: [provideNativeDateAdapter()],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'city-incidents';

  constructor() {}
}
