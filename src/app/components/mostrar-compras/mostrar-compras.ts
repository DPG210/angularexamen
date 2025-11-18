import { Component, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/service.cubos';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mostrar-compras',
  imports: [],
  templateUrl: './mostrar-compras.html',
  styleUrl: './mostrar-compras.css',
})
export class MostrarCompras implements OnInit {
  public compras!: Array<any>;

  constructor(
    private _service: ServiceCubos,
    private _router: Router,
  ) { }

  ngOnInit(): void {
    if (this._service.token == "") {
      this._router.navigate(['/login']);
    } else {
      this._service.getComrpas().subscribe(response => {
        this.compras = response
      })
    }

  }

  volverPerfil(): void {
    this._router.navigate(["/perfil"])
  }

  comprarCubo(): void {
    this._router.navigate(["/pedido"])
  }
}
