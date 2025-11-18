import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidoCubos } from './pedido-cubos';

describe('PedidoCubos', () => {
  let component: PedidoCubos;
  let fixture: ComponentFixture<PedidoCubos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidoCubos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedidoCubos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
