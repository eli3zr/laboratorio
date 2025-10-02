import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventario',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './inventario.html', 
  styleUrl: './inventario.css'
})

export class Inventario {
  titulo = 'Laboratorio';
  productos: any[] = [
    { nombre: 'Laptop', stock: 15 },
    { nombre: 'Mouse', stock: 4 },      
    { nombre: 'Bocinas', stock: 12 },
    { nombre: 'USB', stock: 5 },      
    { nombre: 'Tarjeta SD', stock: 18 },
    { nombre: 'Audifonos', stock: 2 },       
    { nombre: 'Camara', stock: 10 },
    { nombre: 'Tablet', stock: 1 },         
  ];
}
