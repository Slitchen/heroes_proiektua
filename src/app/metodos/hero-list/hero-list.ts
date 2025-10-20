import { Component, OnInit } from '@angular/core';
import { HEROES } from '../../data/mock-heroes';
import { RouterModule } from '@angular/router';
import { IHero } from '../../pages/hero';
import { IHeroForm } from '../../pages/form-page/hero-form';
import { HeroService } from '../../services/hero.service';
import { RouterLink } from '@angular/router';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-hero-list',
  imports: [RouterModule, ReactiveFormsModule],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.css'
})
export class HeroList implements OnInit {
  heroes: IHero[] = [];

  constructor(private heroService: HeroService) {}

  ngOnInit(): void {
    // this.heroes = HEROES;
    this.heroes = this.heroService.getHeroes();

  }

  spliceFunction(index: number) {
    this.heroes.splice(index, 1)
  }
  
}
