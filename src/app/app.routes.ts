import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { HeroesPage } from './pages/heroes-page/heroes-page';
import { HeroePage } from './pages/heroe-page/heroe-page';
import { FormPage } from './pages/form-page/form-page';


export const routes: Routes = [
    {path: '', component: HomePage},
    {path: 'heroes', component: HeroesPage},
    {path: 'heroe/:id', component: HeroePage},
    {path: 'form', component: FormPage}

];
