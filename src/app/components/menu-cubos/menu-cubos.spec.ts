import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuCubos } from './menu-cubos';

describe('MenuCubos', () => {
  let component: MenuCubos;
  let fixture: ComponentFixture<MenuCubos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuCubos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuCubos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
