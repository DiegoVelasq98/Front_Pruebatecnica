import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private baseUrl = 'http://localhost:9002/api/v1/carrito';

  async listar() {
    const token = localStorage.getItem('token');
    return axios.get(this.baseUrl, { headers: { Authorization: `Bearer ${token}` } });
  }

  async agregar(productoId: number, cantidad: number) {
    const token = localStorage.getItem('token');
    return axios.post(`${this.baseUrl}/add`, { productoId, cantidad }, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  async eliminar(id: number) {
    const token = localStorage.getItem('token');
    return axios.delete(`${this.baseUrl}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  async checkout() {
    const token = localStorage.getItem('token');
    return axios.post(`${this.baseUrl}/checkout`, {}, { headers: { Authorization: `Bearer ${token}` } });
  }
}
