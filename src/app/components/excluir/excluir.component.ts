import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Livro } from 'src/app/models/Livros';
import { LivroService } from 'src/app/services/livro-service.service';

@Component({
  selector: 'app-excluir',
  templateUrl: './excluir.component.html',
  styleUrls: ['./excluir.component.css']
})
export class ExcluirComponent implements OnInit{

  inputdata:any
  Livro!: Livro;

  constructor(@Inject(MAT_DIALOG_DATA) public data:any, private LivroService: LivroService, private router: Router, private ref:MatDialogRef<ExcluirComponent>){}

  ngOnInit(): void {
      this.inputdata = this.data;

      this.LivroService.GetLivro(this.inputdata.id).subscribe(data => {
          this.Livro = data.dados;
      });
  }

  excluir(){
    this.LivroService.ExcluirLivro(this.inputdata.id).subscribe(data => {
       this.ref.close();
       window.location.reload();
    });
  }

  voltar(){  
       this.ref.close();
       window.location.reload();
  }

}
