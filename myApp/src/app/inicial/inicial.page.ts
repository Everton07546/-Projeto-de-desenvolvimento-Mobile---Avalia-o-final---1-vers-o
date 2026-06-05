import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicial',
  templateUrl: './inicial.page.html',
  styleUrls: ['./inicial.page.scss'],
  standalone: false
})
export class InicialPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() { }

  irParaLogin() {
    this.router.navigate(['/login']); // Nome da sua rota de login
  }

}