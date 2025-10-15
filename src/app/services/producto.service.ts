import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private baseUrl = 'http://localhost:9001/api/v1/productos';

  async listar() {
    return axios.get(this.baseUrl);
  }

  async obtener(id: number) {
    return axios.get(`${this.baseUrl}/${id}`);
  }

  async crear(producto: any) {
    return axios.post(this.baseUrl, producto);
  }

  async actualizar(id: number, producto: any) {
    return axios.put(`${this.baseUrl}/${id}`, producto);
  }

  async eliminar(id: number) {
    return axios.delete(`${this.baseUrl}/${id}`);
  }
}
