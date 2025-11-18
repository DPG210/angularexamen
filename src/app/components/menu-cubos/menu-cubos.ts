import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ServiceCubos } from '../../services/service.cubos';
import { Cubo } from '../../models/Cubo';


@Component({
  selector: 'app-menu-cubos',
  imports: [RouterModule],
  templateUrl: './menu-cubos.html',
  styleUrl: './menu-cubos.css',
})
export class MenuCubos implements OnInit {
  public marcas!: Array<any>
  public cubos!: Array<Cubo>
  public token!: any


  constructor(private _service: ServiceCubos) {

  }

  ngOnInit(): void {
    this._service.getMarcas().subscribe(response => {
      this.marcas = response
    }

    )
    this.token = localStorage.getItem("token");
  }

  cerrarSesion(): void {
    this._service.token = "";
  }
}
