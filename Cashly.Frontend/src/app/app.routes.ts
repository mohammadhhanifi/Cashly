import { Routes } from '@angular/router';
import { Categories } from './pages/categories/ui/categories';
import { Transactions } from './pages/transactions/ui/transactions';

export const routes: Routes = [
  { path: 'categories', component: Categories },
  { path: 'transactions', component: Transactions },
  { path: '', redirectTo: 'categories', pathMatch: "full" },
  { path: '**', redirectTo: 'categories' },

];
