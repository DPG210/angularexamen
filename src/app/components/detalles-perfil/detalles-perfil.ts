import { Component, OnInit } from '@angular/core';
import { Perfil } from '../../models/Perfil';
import { ServiceCubos } from '../../services/service.cubos';
import { Router } from '@angular/router';
@Component({
  selector: 'app-detalles-perfil',
  imports: [],
  templateUrl: './detalles-perfil.html',
  styleUrl: './detalles-perfil.css',
})
export class DetallesPerfil implements OnInit {
  public perfil!: Perfil;

  constructor(
    private _service: ServiceCubos,
    private _router: Router
  ) { }

  ngOnInit(): void {
    if (this._service.token == "") {
      this._router.navigate(['/login']);
    } else {
      this._service.getPerfil().subscribe(response => {
        this.perfil = response
      })
    }

  }
  mostrarCompras(): void {
    this._router.navigate(['/compras']);
  }
}
