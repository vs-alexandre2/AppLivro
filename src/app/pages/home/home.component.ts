import { Component, OnInit } from '@angular/core';
import { LivroService } from 'src/app/services/livro-service.service';
import { Livro } from '../../models/Livros';
import { ExcluirComponent } from '../../components/excluir/excluir.component'
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{

  Livros: Livro[] = [];
  LivrosGeral: Livro[] = [];
  columnsToDisplay = ['Livro', 'Gênero', 'Autor', 'Ações', 'Excluir'];


  constructor(private LivroService : LivroService, public matDialog: MatDialog) { }


  ngOnInit(): void {
    this.LivroService.GetLivros().subscribe((data) => {
      const dados = data.dados;
      this.LivrosGeral = dados;
      this.Livros = dados;
    })
  }


  search(event : Event){
    const target = event.target as HTMLInputElement;
    const value = target.value.toLowerCase();

    this.Livros = this.LivrosGeral.filter(Livro => {
      return Livro.livro.toLowerCase().includes(value);
    })
  }


  openDialog(id : number){
    this.matDialog.open(ExcluirComponent,{
      width: '350px',
      height: '350px',
      data: {
        id: id
      }
    })
  }


}



