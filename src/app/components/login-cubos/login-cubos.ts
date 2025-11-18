import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Usuario } from '../../models/Usuario';
import { ServiceCubos } from '../../services/service.cubos';


@Component({
  selector: 'app-login-cubos',
  imports: [FormsModule, RouterModule],
  templateUrl: './login-cubos.html',
  styleUrl: './login-cubos.css',
})
export class LoginCubos implements OnInit {

  public mensaje!: string;
  public mensaje2!: string;

  @ViewChild("cajanom") cajaUsuario!: ElementRef;
  @ViewChild("cajapass") cajaPassword!: ElementRef;

  constructor(
    private _service: ServiceCubos,
    private _router: Router
  ) { }

  ngOnInit(): void {

  }

  loginUsuarioA(): void {
    let nombre = this.cajaUsuario.nativeElement.value;
    let password = this.cajaPassword.nativeElement.value;
    let usuario = new Usuario(nombre, password);

    this._service.loginUsuario(usuario).subscribe(response => {
      this._service.token = response.response;
      localStorage.setItem("token", response.response);
      this._router.navigate(["/perfil"]).then(() => window.location.reload());

    })
  }
}
