import { Component } from '@angular/core';

@Component({
  selector: 'app-mascota',
  imports: [],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css',
})
export class Mascota {
  mascota: string='';
  raza: string='';
  edad: string='';
  dueño: number | null = null;
  listmascot:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("pets");

    if (datos)
      this.listmascot = JSON.parse(datos);
  }

guardar(){
  const nuevamascota={
    mascota:this.mascota,
    apellido:this.apellido,
    correo:this.correo,
    telefono:this.telefono
  }
  this.listmascot.push(nuevamascota)
  console.log(this.listmascot)

  localStorage.setItem("pets", JSON.stringify(this.listmascot))
}
cancelar(){
  this.mascota="";
  this.apellido="";
  this.correo = "" ;
  this.telefono=null ;
  
}

}
