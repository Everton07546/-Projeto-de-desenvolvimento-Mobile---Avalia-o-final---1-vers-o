import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  email = '';
  senha = '';

  private readonly API_URL = 'http://localhost:3000/api/auth/login';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit() {
    const token = localStorage.getItem('token');
    if (token) {
      console.log('Usuário já está logado');
      // this.router.navigate(['/meus-agendamentos']);
    }
  }

  login() {
    if (!this.email || !this.senha) {
      console.log('Preencha os campos');
      return;
    }

    const dados = {
      email: this.email,
      senha: this.senha
    };

    this.http.post(this.API_URL, dados).subscribe({
      next: (res: any) => {
        console.log('✅ Login realizado com sucesso!', res);

        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));

        this.router.navigate(['agendamento']);
      },
      error: (err) => {
        console.error('❌ Erro no login:', err);
        alert('E-mail ou senha incorretos.');
      }
    });
  }

  // ✅ NOVA FUNÇÃO ADICIONADA
  irParaCadastro() {
    this.router.navigate(['/cadastro']);
  }
}