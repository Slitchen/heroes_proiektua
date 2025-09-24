import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonHeroe } from "../../metodos/button-heroe/button-heroe";

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ButtonHeroe],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePage {

}
