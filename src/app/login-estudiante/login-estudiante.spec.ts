import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginEstudiante } from './login-estudiante';

describe('LoginEstudiante', () => {
  let component: LoginEstudiante;
  let fixture: ComponentFixture<LoginEstudiante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginEstudiante]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginEstudiante);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
