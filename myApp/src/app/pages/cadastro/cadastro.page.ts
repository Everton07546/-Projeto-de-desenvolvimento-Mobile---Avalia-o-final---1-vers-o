import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false
})
export class CadastroPage implements OnInit {

  // Variáveis ligadas ao [(ngModel)] do seu HTML
  nome = '';
  email = '';
  senha = '';
  telefone = '';

  // URL do seu backend Node.js
  private readonly API_URL = 'http://localhost:3000/api/auth/cadastro';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit() {
  }

  cadastrar() {
    // Validação simples antes de enviar
    if (!this.nome || !this.email || !this.senha) {
      alert('Por favor, preencha os campos obrigatórios (Nome, Email e Senha)');
      return;
    }

    const dados = {
      nome: this.nome,
      email: this.email,
      senha: this.senha,
      telefone: this.telefone
    };

    // Faz a requisição POST para o seu backend
    this.http.post(this.API_URL, dados).subscribe({
      next: (res: any) => {
        console.log('✅ Usuário criado:', res);
        alert('Cadastro realizado com sucesso!');
        
        // Redireciona para a tela de login para o usuário entrar
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('❌ Erro no cadastro:', err);
        // Exibe a mensagem de erro que você definiu no controller do backend
        const msg = err.error?.error || 'Erro ao realizar cadastro';
        alert(msg);
      }
    });
  }
}