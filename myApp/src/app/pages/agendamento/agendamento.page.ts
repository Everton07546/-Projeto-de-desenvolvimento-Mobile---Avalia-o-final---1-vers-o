import { Component, NgZone } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agendamento',
  templateUrl: './agendamento.page.html',
  standalone: false
})
export class AgendamentoPage {
  servico = '';
  horario = '';
  data = new Date().toISOString(); 

  horarios: string[] = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

  private readonly API_URL = 'http://localhost:3000/api/agendamentos';

  constructor(private http: HttpClient, private router: Router, private zone: NgZone) {}

  getHeaders() {
    const token = localStorage.getItem('token');
    return { headers: new HttpHeaders().set('Authorization', `Bearer ${token}`) };
  }

  criarAgendamento() {
    if (!this.servico || !this.data || !this.horario) {
      alert('Preencha todos os campos.');
      return;
    }

    const dados = { servico: this.servico, data: this.data, horario: this.horario };

    this.http.post(this.API_URL, dados, this.getHeaders()).subscribe({
      next: () => {
        alert('Agendado com sucesso!');
        this.zone.run(() => {
          this.router.navigate(['/meus-agendamentos']); // Redireciona para onde está a lista
        });
      },
      error: () => alert('Erro ao salvar agendamento.')
    });
  }
}