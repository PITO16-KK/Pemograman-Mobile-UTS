import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'bicara',
    loadChildren: () => import('./bicara/bicara.module').then(m => m.BicaraPageModule)
  },
  {
    path: 'perasaan',
    loadChildren: () => import('./perasaan/perasaan.module').then(m => m.PerasaanPageModule)
  },
  {
    path: 'main-belajar',
    loadChildren: () => import('./main-belajar/main-belajar.module').then(m => m.MainBelajarPageModule)
  },
  {
    path: 'jadwalku',
    loadChildren: () => import('./jadwalku/jadwalku.module').then(m => m.JadwalkuPageModule)
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
