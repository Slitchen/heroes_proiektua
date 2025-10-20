import { Component } from '@angular/core';
import { IHeroForm } from './hero-form';
import { HeroService } from '../../services/hero.service';
import { RouterLink } from '@angular/router';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { IHero } from '../hero';

@Component({
  selector: 'app-form-page',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './form-page.html',
  styleUrl: './form-page.css'
})
export class FormPage {

  heroForm = new FormGroup<IHeroForm>({
    id: new FormControl<number | null>(null),
    name: new FormControl<string | null>(null),
  });

  constructor(private heroService: HeroService) {}

  onSubmit() {
    if (this.heroForm.valid) {
      const hero = this.heroForm.value as IHero;
      this.heroService.addHero(hero);
      console.log('Nuevo héroe agregado:', hero);
      console.log('Lista actualizada:', this.heroService.getHeroes());
      this.heroForm.reset();

    }
  }

}