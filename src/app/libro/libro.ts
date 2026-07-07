import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-libro',
  imports: [FormsModule,CommonModule],
  templateUrl: './libro.html',
  styleUrl: './libro.css',
})
export class Libro {
  titulo: string='';
  autor: string='';
  anio: number | null = null;
  editorial: string='';
  listalib:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("libro");

    if (datos)
      this.listalib = JSON.parse(datos);
  }

guardar(){
  const nuevolib={
    titulo:this.titulo,
    autor:this.autor,
    anio:this.anio,
    editorial:this.editorial
  }
  this.listalib.push(nuevolib)
  console.log(this.listalib)

  localStorage.setItem("libro", JSON.stringify(this.listalib))
}
cancelar(){
  this.titulo="";
  this.autor="";
  this.anio = null;
  this.editorial="";
  
}
}

