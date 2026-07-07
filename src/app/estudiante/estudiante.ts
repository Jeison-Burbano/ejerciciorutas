import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estudiante',
  imports: [FormsModule,CommonModule],
  templateUrl: './estudiante.html',
  styleUrl: './estudiante.css',
})
export class Estudiante {
  nombre: string='';
  edad: number | null = null;
  programa: string='';
  semestre: string='';
  listest:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("users");

    if (datos)
      this.listest = JSON.parse(datos);
  }

guardar(){
  const nuevouser={
    nombre:this.nombre,
    edad:this.edad,
    programa:this.programa,
    semestre:this.semestre
  }
  this.listest.push(nuevouser)
  console.log(this.listest)

  localStorage.setItem("users", JSON.stringify(this.listest))
}
cancelar(){
  this.nombre="";
  this.edad=null;
  this.programa = "" ;
  this.semestre="" ;
  
}
}

