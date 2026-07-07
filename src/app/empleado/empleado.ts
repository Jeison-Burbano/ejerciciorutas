import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-empleado',
  imports: [FormsModule, CommonModule],
  templateUrl: './empleado.html',
  styleUrl: './empleado.css',
})
export class Empleado {
  nombre3: string='';
  documento: string='';
  cargo: string='';
  salario: number | null = null;
  listemple:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("users");

    if (datos)
      this.listemple = JSON.parse(datos);
  }

guardar(){
  const nuevouser={
    nombre3:this.nombre3,
    documento:this.documento,
    cargo:this.cargo,
    salario:this.salario
  }
  this.listemple.push(nuevouser)
  console.log(this.listemple)

  localStorage.setItem("users", JSON.stringify(this.listemple))
}
cancelar(){
  this.nombre3="";
  this.documento="";
  this.cargo = "" ;
  this.salario=null ;
  
}
}
