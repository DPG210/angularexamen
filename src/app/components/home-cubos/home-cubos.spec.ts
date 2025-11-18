import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeCubos } from './home-cubos';

describe('HomeCubos', () => {
  let component: HomeCubos;
  let fixture: ComponentFixture<HomeCubos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeCubos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeCubos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
