import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ServiceCubos } from '../../services/service.cubos';
import { FormsModule } from '@angular/forms';
import { Cubo } from '../../models/Cubo';
import { Router } from '@angular/router';
@Component({
  selector: 'app-pedido-cubos',
  imports: [FormsModule],
  templateUrl: './pedido-cubos.html',
  styleUrl: './pedido-cubos.css',
})
export class PedidoCubos implements OnInit {
  public cubos!: Array<Cubo>
  @ViewChild("selectcubo") selectCubo!: ElementRef;

  constructor(
    private _service: ServiceCubos,
    private _router: Router
  ) {

  }

  ngOnInit(): void {
    if (this._service.token == "") {
      this._router.navigate(['/login']);
    } else {
      this._service.getCubos().subscribe(response => {
        this.cubos = response;
      })
    }

  }

  realizarPedido(): void {
    let cubo = this.selectCubo.nativeElement.value
    this._service.postPedido(cubo).subscribe(response => {
      this._router.navigate(['/compras']);
    })
  }
}
