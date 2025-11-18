import { Component, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/service.cubos';
import { Cubo } from '../../models/Cubo';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home-cubos',
  imports: [RouterModule],
  templateUrl: './home-cubos.html',
  styleUrl: './home-cubos.css',
})
export class HomeCubos implements OnInit {
  public cubos!: Array<Cubo>
  constructor(private _service: ServiceCubos) { }

  ngOnInit(): void {
    this._service.getCubos().subscribe(response => {
      this.cubos = response
    })
  }
}
