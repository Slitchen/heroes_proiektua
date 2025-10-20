import { Injectable } from "@angular/core";
import { IHero } from "../pages/hero";
import { HEROES } from "../data/mock-heroes";

@Injectable({
    providedIn: 'root'
})

export class HeroService {
    //los tres puntos copia todo lo del array y lo vuelca dentro del otro array
    private heroes: IHero[] = HEROES// [...HEROES];

    getHeroes():IHero[]{
        return this.heroes;
    }

    addHero(hero: IHero){
        if(hero.id != null){
        //pilla todo el array viejo y lo vuelca en el nuevo con todo lo que tenía
        const newHero = { ...hero}
        this.heroes.push(newHero);
        }else{
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
        let id = this.heroes.reduce((accumulator, currentValue) => 
            {
                if (accumulator > currentValue.id) {
                    return accumulator;
                } else {
                    return currentValue.id
                }
            },0,
        );
        id++;

        const newHero = { ...hero, id: id}
        this.heroes.push(newHero);
        }

    }

    modifyHero(id: number, name: string, oldId: number){
        let pos = this.searchHero(oldId);
        if(pos !== -1){
        this.heroes[pos].name = name
        this.heroes[pos].id = id
        }
    }

    searchHero(id: number){
        let pos = 0;
        for(let i = 0; i<this.heroes.length; i++){
            if(this.heroes[i].id == id){
                return pos = i;
            }
        }
        return -1;
    }
}