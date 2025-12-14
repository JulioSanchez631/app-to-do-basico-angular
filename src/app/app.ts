import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { tarjetasComponente } from './tarjeta/tarjeta';

import { Tarjeta } from '../app/interfaces/tarea.interfaz';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,tarjetasComponente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('listaTareas');

  tareas = signal<Tarjeta[]> ([
    { id: 1, titulo: 'Tarea', descripcion: 'Crear componentes y estructura inicial.', completado: true },
    { id: 2, titulo: 'Tarea', descripcion: 'Realizar ejercicios de comunicación entre componentes.', completado: false },
    { id: 3, titulo: 'Tarea', descripcion: 'Usar lógica en el servicio para filtrar tareas.', completado: false },
    { id: 4, titulo: 'Tarea', descripcion: 'Aplicar carga diferida al historial.', completado: false },
  ])

  agregarTarea(tarea : HTMLElement) : void {

    if(tarea instanceof HTMLInputElement && tarea.value != ''){

      const nuevaTarea : Tarjeta = {
        id: 0,
        titulo: 'Tarea',
        descripcion: tarea.value,
        completado : false
      }

      this.tareas.update(tareasActuales => [...tareasActuales, nuevaTarea]);
      
      tarea.value = '';

    } else{
      alert('Coloca informacion porfavor.');
    }

  }

  elimitarTareaItem(id : number){
    console.log(id);
    console.log('EJECUTADO');
    this.tareas.update(tareasActuales => {
      return tareasActuales.filter(tarea => tarea.id !== id);
    })
  }

  tareaCompletada(id : number){
    console.log(id);
    this.tareas.update(tareasActuales => {
      return tareasActuales.map(item => {

        if(item.id == id){
          return {
            ...item,
            completado: !item.completado
          }
        }
        
        return item;

      })
    })
  }

  /*
    tareaCompletada(id : number){
    console.log(id);
    this.tareas.update(tareasActuales => {
      return tareasActuales.map(item => {

        if(item.id == id){
          item.completado = !item.completado;
        }

      })
    })
  }
  */


}
