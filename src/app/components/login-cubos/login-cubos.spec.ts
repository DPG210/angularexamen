import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginCubos } from './login-cubos';

describe('LoginCubos', () => {
  let component: LoginCubos;
  let fixture: ComponentFixture<LoginCubos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginCubos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginCubos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
