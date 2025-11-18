import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetallesPerfil } from './detalles-perfil';

describe('DetallesPerfil', () => {
  let component: DetallesPerfil;
  let fixture: ComponentFixture<DetallesPerfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallesPerfil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetallesPerfil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
