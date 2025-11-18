import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcasCubos } from './marcas-cubos';

describe('MarcasCubos', () => {
  let component: MarcasCubos;
  let fixture: ComponentFixture<MarcasCubos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarcasCubos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarcasCubos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
