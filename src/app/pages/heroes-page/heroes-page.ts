import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroList } from '../../metodos/hero-list/hero-list';

@Component({
  selector: 'app-heroes-page',
  imports: [RouterLink, HeroList],
  templateUrl: './heroes-page.html',
  styleUrl: './heroes-page.css'
})
export class HeroesPage {

}
