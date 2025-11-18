import { Routes } from '@angular/router';
import { HomeCubos } from './components/home-cubos/home-cubos';
import { LoginCubos } from './components/login-cubos/login-cubos';
import { MarcasCubos } from './components/marcas-cubos/marcas-cubos';
import { DetallesCubo } from './components/detalles-cubo/detalles-cubo';
import { DetallesPerfil } from './components/detalles-perfil/detalles-perfil';
import { MostrarCompras } from './components/mostrar-compras/mostrar-compras';
import { PedidoCubos } from './components/pedido-cubos/pedido-cubos';

export const routes: Routes = [
    { path: "", component: HomeCubos },
    { path: "login", component: LoginCubos },
    { path: "marcas/:marca", component: MarcasCubos },
    { path: "detalles/:idcubo", component: DetallesCubo },
    { path: "perfil", component: DetallesPerfil },
    { path: "compras", component: MostrarCompras },
    { path: "pedido", component: PedidoCubos }
];
