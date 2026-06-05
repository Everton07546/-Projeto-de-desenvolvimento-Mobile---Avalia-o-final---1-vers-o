import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false
})
export class PerfilPage implements OnInit {
  user: any = null;
  editando = false;
  private readonly API_URL = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    }
  }

  getHeaders() {
    const token = localStorage.getItem('token');
    return { headers: new HttpHeaders().set('Authorization', `Bearer ${token}`) };
  }

  atualizarPerfil() {
    if (!this.editando) {
      this.editando = true;
      return;
    }

    // Se já estiver editando, envia para o servidor
    this.http.put(`${this.API_URL}/${this.user.id}`, this.user, this.getHeaders()).subscribe({
      next: (res: any) => {
        this.user = res;
        localStorage.setItem('user', JSON.stringify(res)); // Atualiza cache local
        this.editando = false;
        alert('Perfil atualizado com sucesso!');
      },
      error: () => alert('Erro ao atualizar perfil. Verifique os dados.')
    });
  }

  voltar() {
    this.router.navigate(['/meus-agendamentos']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/inicial']);
  }
}