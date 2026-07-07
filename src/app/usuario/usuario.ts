import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuario',
  imports: [FormsModule,CommonModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario {
  nombre1: string='';
  apellido: string='';
  correo: string='';
  telefono: number | null = null;
  listuser:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("users");

    if (datos)
      this.listuser = JSON.parse(datos);
  }

guardar(){
  const nuevouser={
    nombre1:this.nombre1,
    apellido:this.apellido,
    correo:this.correo,
    telefono:this.telefono
  }
  this.listuser.push(nuevouser)
  console.log(this.listuser)

  localStorage.setItem("users", JSON.stringify(this.listuser))
}
cancelar(){
  this.nombre1="";
  this.apellido="";
  this.correo = "" ;
  this.telefono=null ;
  
}

}
