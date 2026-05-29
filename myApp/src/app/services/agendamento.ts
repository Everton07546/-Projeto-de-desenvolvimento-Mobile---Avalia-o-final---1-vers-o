import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {

  private readonly API_URL = 'http://localhost:3000/api/agendamentos';

  constructor(private http: HttpClient) {}

  // =========================
  // HEADERS COM TOKEN
  // =========================
  private getHeaders() {
    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: token || ''
      })
    };
  }

  // =========================
  // LISTAR AGENDAMENTOS
  // =========================
  listar() {
    return this.http.get(this.API_URL, this.getHeaders());
  }

  // =========================
  // CRIAR AGENDAMENTO
  // =========================
  criar(dados: any) {
    return this.http.post(this.API_URL, dados, this.getHeaders());
  }

  // =========================
  // (OPCIONAL) DELETAR
  // =========================
  deletar(id: string) {
    return this.http.delete(`${this.API_URL}/${id}`, this.getHeaders());
  }
}