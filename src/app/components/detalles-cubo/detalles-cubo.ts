import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, RouterModule } from '@angular/router';
import { Cubo } from '../../models/Cubo';
import { ServiceCubos } from '../../services/service.cubos';

@Component({
  selector: 'app-detalles-cubo',
  imports: [RouterModule],
  templateUrl: './detalles-cubo.html',
  styleUrl: './detalles-cubo.css',
})
export class DetallesCubo implements OnInit {
  public cubo!: Cubo;

  constructor(
    private _service: ServiceCubos,
    private _activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this._activatedRoute.params.subscribe((param: Params) => {
      let id = parseInt(param['idcubo']);
      this._service.getCubo(id).subscribe(response => {
        this.cubo = response
      })
    })
  }
}
