import { Component, OnInit } from '@angular/core';
import { Cubo } from '../../models/Cubo';
import { ServiceCubos } from '../../services/service.cubos';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Params } from '@angular/router';
@Component({
  selector: 'app-marcas-cubos',
  imports: [RouterModule],
  templateUrl: './marcas-cubos.html',
  styleUrl: './marcas-cubos.css',
})
export class MarcasCubos implements OnInit {

  public cubos!: Array<Cubo>

  constructor(
    private _service: ServiceCubos,
    private _activatedRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    this._activatedRoute.params.subscribe((param: Params) => {
      let id = param['marca'];
      this._service.getMarca(id).subscribe(response => {
        this.cubos = response;
      })
    })
  }
}
