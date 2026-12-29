import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent, BlogComponent, YoutubeComponent } from './pages';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'sobre',
    pathMatch: 'full',
  },
  {
    path: 'sobre',
    component: AboutComponent,
  },
  {
    path: 'blog',
    component: BlogComponent,
  },
  {
    path: 'blog/:id',
    component: BlogComponent,
  },
  {
    path: 'page/:id',
    redirectTo: 'blog/:id',
    pathMatch: 'full',
  },
  {
    path: 'youtube',
    component: YoutubeComponent,
  },
  {
    path: '**',
    redirectTo: 'sobre',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      useHash: true,
      scrollPositionRestoration: 'top',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
