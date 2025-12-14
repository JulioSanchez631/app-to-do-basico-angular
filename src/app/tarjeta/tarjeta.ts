import { Component, EventEmitter, Output, Input } from '@angular/core';

import { Tarjeta } from '../interfaces/tarea.interfaz';

@Component({
  selector: 'app-tarjeta',
  imports: [],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})

export class tarjetasComponente{
  @Input() 
  tareaDatos! : Tarjeta;

  @Output() 
  tareaEliminada = new EventEmitter<number>();

  @Output()
  tareaCompletado = new EventEmitter<number>();

  eliminarTarea(){
    this.tareaEliminada.emit(this.tareaDatos.id);
  }

  marcarCompletado(){
    this.tareaCompletado.emit(this.tareaDatos.id);
  }

  completarTarea(){

  }

}

