import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-producto',
  imports: [FormsModule,CommonModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto {
  nombre2: string='';
  categoria: string='';
  precio: number | null = null;
  cantidad: number | null = null;
  prodlist:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("productos");

    if (datos)
      this.prodlist = JSON.parse(datos);
  }

guardar(){
  const nuevoproducto={
    nombre2:this.nombre2,
    categoria:this.categoria,
    precio:this.precio,
    cantidad:this.cantidad
  }
  this.prodlist.push(nuevoproducto)
  console.log(this.prodlist)

  localStorage.setItem("productos", JSON.stringify(this.prodlist))
}
cancelar(){
  this.nombre2="";
  this.categoria="";
  this.precio = null ;
  this.cantidad=null ;
  
}
}

