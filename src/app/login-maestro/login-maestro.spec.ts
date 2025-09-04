import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginMaestro } from './login-maestro';

describe('LoginMaestro', () => {
  let component: LoginMaestro;
  let fixture: ComponentFixture<LoginMaestro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginMaestro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginMaestro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
