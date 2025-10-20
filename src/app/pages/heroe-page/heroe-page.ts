import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { HEROES } from '../../data/mock-heroes';
import { IHeroForm } from '../form-page/hero-form';
import { HeroService } from '../../services/hero.service';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { IHero } from '../hero';

@Component({
  selector: 'app-heroe-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './heroe-page.html',
  styleUrl: './heroe-page.css',
})

export class HeroePage {

  private router = inject(Router)

  heroChangeForm = new FormGroup<IHeroForm>({
    id: new FormControl<number | null>(null),
    name: new FormControl<string | null>(null),
  });

  heroes: IHero[] = [];

  //<number | null> significa que puede ser un numero o null y (null) hacer que por defecto sea null
  productId = signal<number | null>(null);
  heroe = signal<any>(null);


  private activatedRoute = inject(ActivatedRoute);

  constructor(private heroService: HeroService) {
    this.activatedRoute.params.subscribe((params) => {
      this.heroes = HEROES;
      const id = Number(params['id']);

      const heroe = this.findHeroId(id);
      if (heroe) {
        this.heroe.set(heroe);
      }

    });
  }

  findHeroId(idx: number) {
    return this.heroes.find(h => h.id == idx)
  }

  errorHutsa(name: string) {
    let error = true
    console.log(name)
    if (name != "") {
      error = false
    }
    console.log(error)
    return error
  }

  onSubmit() {
    console.log("Submit Form /Heroe")

    const oldId: number = Number(this.heroe().id)
    const name: string = String(this.heroChangeForm.value.name);
    console.log(name)
    if (this.errorHutsa(name)) {
      console.log("No se puede dejar el nombre vacio")
      return;
    } else {
      console.log("Los cambios se han realizado")
      const id: number = Number(this.heroChangeForm.value.id) || oldId;;

      console.log("id y oldid", id, oldId)

      this.heroService.modifyHero(id, name, oldId)
      this.heroChangeForm.reset();

      this.router.navigate(['/heroe', id]);
    }

    /*    
    if(id != null){
      this.heroService.modifyHero(id, name, oldId)
    }else{
      this.heroService.modifyHero(oldId, name, oldId)
    }
    */




  }



}
