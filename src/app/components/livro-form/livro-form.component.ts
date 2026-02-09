import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Livro } from 'src/app/models/Livros';
import { LivroService } from 'src/app/services/livro-service.service';

@Component({
  selector: 'app-Livro-form',
  templateUrl: './livro-form.component.html',
  styleUrls: ['./livro-form.component.css']
})
export class LivroFormComponent implements OnInit{
  @Output() onSubmit = new EventEmitter<Livro>();
  @Input() btnAcao!: string;
  @Input() btnTitulo!: string;
  @Input()  dadosLivro: Livro | null = null;

  LivroForm!: FormGroup;

  constructor(private LivroService : LivroService, private router: Router) {
  }


  ngOnInit(): void {
    

    this.LivroForm = new FormGroup ({
      id: new FormControl(this.dadosLivro ? this.dadosLivro.id : 0),
      livro: new FormControl(this.dadosLivro ? this.dadosLivro.livro : '', [Validators.required]),
      autor: new FormControl(this.dadosLivro ? this.dadosLivro.autor : '', [Validators.required]),
      genero: new FormControl(this.dadosLivro ? this.dadosLivro.genero : '', [Validators.required])     
    });
    
    
  }

  submit(){

      console.log(this.LivroForm.value)
      
      this.onSubmit.emit(this.LivroForm.value);
  }

}
