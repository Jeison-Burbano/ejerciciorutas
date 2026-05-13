import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [FormsModule, CommonModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  nombre: string='';
  correo: string='';
  asunto: string='';
  mensaje: string='';
  listcontac:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("users");

    if (datos)
      this.listcontac = JSON.parse(datos);
  }

guardar(){
  const nuevouser={
    nombre:this.nombre,
    correo:this.correo,
    asunto:this.asunto,
    mensaje:this.mensaje
  }
  this.listcontac.push(nuevouser)
  console.log(this.listcontac)

  localStorage.setItem("users", JSON.stringify(this.listcontac))
}
cancelar(){
  this.nombre="";
  this.correo="";
  this.asunto = "" ;
  this.mensaje= "";
  
}
}
