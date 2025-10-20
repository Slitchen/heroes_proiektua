import { FormControl } from "@angular/forms"
export interface IHeroForm {
    id: FormControl<number|null>,
    name: FormControl<String|null>
}