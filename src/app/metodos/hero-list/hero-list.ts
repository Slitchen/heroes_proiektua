import { Component, OnInit } from '@angular/core';
import { HEROES } from '../../data/mock-heroes';
import { IHero } from '../../pages/hero';

@Component({
  selector: 'app-hero-list',
  imports: [],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.css'
})
export class HeroList implements OnInit {
  heroes: IHero[] = [];

  ngOnInit(): void {
    this.heroes = HEROES;
  }
}
