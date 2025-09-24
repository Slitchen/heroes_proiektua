import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonHeroe } from './button-heroe';

describe('ButtonHeroe', () => {
  let component: ButtonHeroe;
  let fixture: ComponentFixture<ButtonHeroe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonHeroe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonHeroe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
