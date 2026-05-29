import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly API_URL = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) {}

  // =========================
  // LOGIN
  // =========================
  login(dados: any) {
    return this.http.post(`${this.API_URL}/login`, dados);
  }

  // =========================
  // CADASTRO
  // =========================
  cadastro(dados: any) {
    return this.http.post(`${this.API_URL}/cadastro`, dados);
  }

  // =========================
  // ATUALIZAR PERFIL
  // =========================
  atualizarPerfil(id: string, dados: any) {
    return this.http.put(`${this.API_URL}/${id}`, dados, this.getHeaders());
  }

  // =========================
  // TOKEN
  // =========================
  getToken() {
    return localStorage.getItem('token');
  }

  // =========================
  // HEADERS COM TOKEN
  // =========================
  getHeaders() {
    const token = this.getToken();

    return {
      headers: new HttpHeaders({
        Authorization: token || ''
      })
    };
  }

  // =========================
  // USUÁRIO
  // =========================
  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // =========================
  // LOGOUT
  // =========================
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // =========================
  // VERIFICAR LOGIN
  // =========================
  isLogged() {
    return !!this.getToken();
  }
}