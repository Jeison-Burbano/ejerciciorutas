import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cita-medica',
  imports: [FormsModule,CommonModule],
  templateUrl: './cita-medica.html',
  styleUrl: './cita-medica.css',
})
export class CitaMedica {
  paciente: string='';
  documento2: number | null = null;
  fecha: number | null = null;
  hora: number | null = null;
  especialidad: string='';
  listmedi:any[]=[];

  constructor(){
    const datos=
    localStorage.getItem("cita");

    if (datos)
      this.listmedi = JSON.parse(datos);
  }

guardar(){
  const nuevacita={
    paciente:this.paciente,
    documento:this.documento2,
    fecha:this.fecha,
    hora:this.hora,
    especialidad:this.especialidad
  }
  this.listmedi.push(nuevacita)
  console.log(this.listmedi)

  localStorage.setItem("cita", JSON.stringify(this.listmedi))
}
cancelar(){
  this.paciente="";
  this.documento2=null ;
  this.fecha =null ;
  this.hora=null ;
  this.especialidad="";
  
}
}

