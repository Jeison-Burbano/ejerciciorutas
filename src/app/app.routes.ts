import { Routes } from '@angular/router';
import { Usuario } from './usuario/usuario';
import { Producto } from './producto/producto';
import { Pedido } from './pedido/pedido';
import { Mascota } from './mascota/mascota';
import { Libro } from './libro/libro';
import { Estudiante } from './estudiante/estudiante';
import { Empleado } from './empleado/empleado';
import { Contacto } from './contacto/contacto';
import { Cliente } from './cliente/cliente';
import { CitaMedica } from './citamedica/cita-medica'; 


export const routes: Routes = [
    {path:'',component:Usuario},
    {path:'usuario',component:Usuario},
    {path:'producto',component:Producto},
    {path:'pedido',component:Pedido},
    {path:'mascota',component:Mascota},
    {path:'libro',component:Libro},
    {path:'estudiante',component:Estudiante},
    {path:'empleado',component:Empleado},
    {path:'contacto',component:Contacto},
    {path:'cliente',component:Cliente},
    {path:'citamedica',component:CitaMedica}
];
