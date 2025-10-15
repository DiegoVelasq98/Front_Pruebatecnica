import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.component.html'
})
export class CarritoComponent implements OnInit {
  carrito: any[] = [];

  constructor(private carritoService: CarritoService) {}

  async ngOnInit() {
    const res = await this.carritoService.listar();
    this.carrito = res.data[0]?.detalles || [];
  }

  async eliminar(id: number) {
    await this.carritoService.eliminar(id);
    this.ngOnInit();
  }

  async checkout() {
    await this.carritoService.checkout();
    alert('Compra finalizada');
    this.carrito = [];
  }
}
