import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { NavMenuComponent } from '../nav-menu/nav-menu.component';

@Component({
  selector: 'app-shared-layout',
  standalone: true,
  imports: [MatToolbar, MatButtonModule, NavMenuComponent],
  templateUrl: './shared-layout.component.html',
  styleUrl: './shared-layout.component.scss',
})
export class SharedLayoutComponent {}
