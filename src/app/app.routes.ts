import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SantaLuciaComponent } from './santa-lucia/santa-lucia.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'santa-lucia-farm-labor', component: SantaLuciaComponent },
];
