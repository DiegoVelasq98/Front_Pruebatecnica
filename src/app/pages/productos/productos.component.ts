import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html'
})
export class ProductosComponent implements OnInit {
  productos: any[] = [];
  producto: any = {};
  modoEdicion = false;

  constructor(private productoService: ProductoService, private carritoService: CarritoService) {}

  async ngOnInit() {
    await this.cargarProductos();
  }

  async cargarProductos() {
    const res = await this.productoService.listar();
    this.productos = res.data;
  }

  async guardarProducto() {
    try {
      if (this.modoEdicion) {
        await this.productoService.actualizar(this.producto.idProducto, this.producto);
        alert('Producto actualizado correctamente');
      } else {
        await this.productoService.crear(this.producto);
        alert('Producto creado correctamente');
      }
      this.producto = {};
      this.modoEdicion = false;
      await this.cargarProductos();
    } catch {
      alert('Error al guardar producto');
    }
  }

  editarProducto(p: any) {
    this.producto = { ...p };
    this.modoEdicion = true;
  }

  async eliminarProducto(id: number) {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      await this.productoService.eliminar(id);
      await this.cargarProductos();
    }
  }

  async agregarAlCarrito(id: number) {
    await this.carritoService.agregar(id, 1);
    alert('Producto agregado al carrito');
  }

  cancelar() {
    this.modoEdicion = false;
    this.producto = {};
  }
}
