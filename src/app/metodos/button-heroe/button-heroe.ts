import { Component, OnInit } from '@angular/core';
import { HEROES } from '../../data/mock-heroes';
import { IHero } from '../../pages/hero';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-button-heroe',
  imports: [RouterLink],
  templateUrl: './button-heroe.html',
  styleUrl: './button-heroe.css',
})
export class ButtonHeroe implements OnInit {
  heroes: IHero[] = [];

  ngOnInit(): void {
    this.heroes = HEROES;
  }

  getHeroName(idx: number) {
    const hero = this.heroes.find(h => h.id == idx + 1);

    //la ? hace un if else pero resumido
    const heroName = hero ? hero.name : null;
    return heroName;
  }
}
