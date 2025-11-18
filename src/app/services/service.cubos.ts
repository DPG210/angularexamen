import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Usuario } from "../models/Usuario";
import { Cubo } from "../models/Cubo";
import { Observable } from "rxjs";
import { Perfil } from "../models/Perfil";

@Injectable()
export class ServiceCubos {
    public token: string

    constructor(private _http: HttpClient) {
        this.token = "";
    }

    loginUsuario(usuario: Usuario): Observable<any> {
        let request = "api/manage/login";
        let url = environment.urlApiCubos + request;
        let json = JSON.stringify(usuario);
        let header = new HttpHeaders().set("Content-type", "application/json");

        return this._http.post(url, json, { headers: header });
    }

    getCubos(): Observable<Array<any>> {
        let request = "api/cubos";
        let url = environment.urlApiCubos + request

        return this._http.get<Array<Cubo>>(url);
    }

    getCubo(id: number): Observable<Cubo> {
        let request = "api/cubos/" + id;

        let url = environment.urlApiCubos + request;

        return this._http.get<Cubo>(url);
    }

    getMarcas(): Observable<Array<string>> {
        let request = "api/cubos/marcas";
        let url = environment.urlApiCubos + request;
        return this._http.get<Array<string>>(url);
    }

    getMarca(nombre: string): Observable<any> {
        let request = "api/cubos/cubosmarca/" + nombre;
        let url = environment.urlApiCubos + request;

        return this._http.get(url);
    }

    getPerfil(): Observable<Perfil> {
        let request = "api/manage/perfilusuario";
        let url = environment.urlApiCubos + request;
        let header = new HttpHeaders().set("Authorization", "bearer " + this.token);

        return this._http.get<Perfil>(url, { headers: header });
    }

    getComrpas(): Observable<any> {
        let request = "api/compra/comprasusuario";
        let url = environment.urlApiCubos + request;

        let header = new HttpHeaders().set("Authorization", "bearer " + this.token);

        return this._http.get(url, { headers: header });

    }

    postPedido(cubo: Cubo): Observable<any> {
        let request = "api/compra/insertarpedido/" + cubo.idCubo;
        let json = JSON.stringify(cubo);
        let header = new HttpHeaders().set("Authorization", "bearer " + this.token);
        let url = environment.urlApiCubos + request;
        return this._http.post(url, json, { headers: header });
    }
}