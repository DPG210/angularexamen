import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MostrarCompras } from './mostrar-compras';

describe('MostrarCompras', () => {
  let component: MostrarCompras;
  let fixture: ComponentFixture<MostrarCompras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MostrarCompras]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MostrarCompras);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
