import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Livro } from 'src/app/models/Livros';
import { LivroService } from 'src/app/services/livro-service.service';

@Component({
  selector: 'app-editar',
  templateUrl: './editar.component.html',
  styleUrls: ['./editar.component.css']
})
export class EditarComponent implements OnInit{

  btnAcao = "Editar";
  btnTitulo = "Editar Livro";
  Livro!: Livro;

  constructor(private LivroService : LivroService, private router :Router,  private route : ActivatedRoute) {


  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.LivroService.GetLivro(id).subscribe((data) => {
        this.Livro = data.dados;

    });
  }

  async editLivro(Livro : Livro){

      this.LivroService.EditLivro(Livro).subscribe(data => {
        this.router.navigate(['/']);
      });

  }

}
