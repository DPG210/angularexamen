import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetallesCubo } from './detalles-cubo';

describe('DetallesCubo', () => {
  let component: DetallesCubo;
  let fixture: ComponentFixture<DetallesCubo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallesCubo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetallesCubo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
