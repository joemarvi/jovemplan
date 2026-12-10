import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main class="container py-5">
      <h1>Página não encontrada</h1>
      <a routerLink="/">Voltar à página inicial</a>
    </main>
  `,
})
export class NotFound {}
