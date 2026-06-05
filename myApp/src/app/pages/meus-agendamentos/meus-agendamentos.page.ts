import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-meus-agendamentos',
  templateUrl: './meus-agendamentos.page.html',
  standalone: false
})
export class MeusAgendamentosPage implements OnInit {

  agendamentos: any[] = [];

  private readonly API_URL = 'http://localhost:3000/api/agendamentos';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.carregarAgendamentos();
  }

  getHeaders() {
    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders().set(
        'Authorization',
        `Bearer ${token}`
      )
    };
  }

  carregarAgendamentos() {
    this.http.get(this.API_URL, this.getHeaders()).subscribe({
      next: (res: any) => {

        // Garante que o frontend sempre tenha um campo "id"
        this.agendamentos = res.map((item: any) => ({
          ...item,
          id: item.id || item._id,
          editando: false
        }));

      },
      error: (err) => console.error('Erro ao carregar:', err)
    });
  }

  salvarEdicao(ag: any) {

    // Segurança extra
    if (!ag.id) {
      alert('Erro: ID do agendamento sumiu!');
      return;
    }

    this.http.put(
      `${this.API_URL}/${ag.id}`,
      ag,
      this.getHeaders()
    ).subscribe({
      next: () => {
        ag.editando = false;

        alert('Alterado com sucesso!');

        // Recarrega lista atualizada
        this.carregarAgendamentos();
      },
      error: () => alert('Erro ao atualizar.')
    });
  }

  excluirAgendamento(id: string) {

    // Evita enviar undefined
    if (!id || id === 'undefined') {
      alert('Erro: Não foi possível encontrar o ID deste agendamento.');
      return;
    }

    if (confirm('Deseja cancelar este horário?')) {

      this.http.delete(
        `${this.API_URL}/${id}`,
        this.getHeaders()
      ).subscribe({
        next: () => this.carregarAgendamentos(),
        error: () => alert('Erro ao excluir.')
      });

    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/inicial']);
  }

}