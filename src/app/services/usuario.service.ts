import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private baseUrl = 'http://localhost:9002/api/v1/usuarios';

  async login(email: string, password: string) {
    const res = await axios.post(`${this.baseUrl}/login`, { email, password });
    localStorage.setItem('token', res.data.token);
    return res.data;
  }

  async register(usuario: any) {
    return axios.post(`${this.baseUrl}/register`, usuario);
  }

  getToken() {
    return localStorage.getItem('token');
  }
}
