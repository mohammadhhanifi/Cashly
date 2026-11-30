import { Component } from '@angular/core';
import { Sidebar } from '../../sidebar/ui/sidebar';
import { RouterOutlet } from '@angular/router';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { PageHeader } from '../../page-header/ui/page-header';

@Component({
  imports: [Sidebar, RouterOutlet, HlmSidebarImports, PageHeader],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout { }
