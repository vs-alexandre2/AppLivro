import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Livro } from 'src/app/models/Livros';
import { LivroService } from 'src/app/services/livro-service.service';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent implements OnInit {

  btnAcao = "Cadastrar";
  btnTitulo = "Cadastrar Livro";

  constructor(private LivroService : LivroService, private router: Router) {
  }

  ngOnInit(): void {
  }

  createLivro(Livro: Livro){

       this.LivroService.CreateLivro(Livro).subscribe((data) => {
          this.router.navigate(['/']);
       })
  }



}
