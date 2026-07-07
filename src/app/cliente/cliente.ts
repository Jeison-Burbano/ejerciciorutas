import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cliente',
  imports: [FormsModule,CommonModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente {
  nombre4: string='';
  cedula: number | null = null;
  direccion: string='';
  telefono2: number | null = null;
  listclient:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("cliente");

    if (datos)
      this.listclient = JSON.parse(datos);
  }

guardar(){
  const nuevocliente={
    nombre4:this.nombre4,
    cedula:this.cedula,
    direccion:this.direccion,
    telefono2:this.telefono2
  }
  this.listclient.push(nuevocliente)
  console.log(this.listclient)

  localStorage.setItem("cliente", JSON.stringify(this.listclient))
}
cancelar(){
  this.nombre4="";
  this.cedula=null;
  this.direccion = "";
  this.telefono2=null ;
  
}
}
