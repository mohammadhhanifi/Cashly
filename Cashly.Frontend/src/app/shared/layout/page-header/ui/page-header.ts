import {
  matKeyboardArrowDownFillOutline,
  matNotificationsOutline,
  matLightModeOutline,
  matDarkModeOutline,
}
  from '@ng-icons/material-symbols/outline';
import { Component, inject, signal } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { ThemeService } from '../../../services/theme-service';

@Component({
  imports: [
    HlmButtonImports,
    HlmAvatarImports,
    NgIcon,
  ],
  selector: 'app-page-header',
  styleUrl: './page-header.css',
  templateUrl: './page-header.html',
  providers: [
    provideIcons({
      matKeyboardArrowDownFillOutline,
      matNotificationsOutline,
      matLightModeOutline,
      matDarkModeOutline,

    }),
  ],

})
export class PageHeader {
  themeService = inject(ThemeService);
  
}
