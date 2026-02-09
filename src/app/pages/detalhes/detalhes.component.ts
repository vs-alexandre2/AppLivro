import { Component, OnInit } from '@angular/core';
import { LivroService } from 'src/app/services/livro-service.service';
import { Livro } from 'src/app/models/Livros';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.component.html',
  styleUrls: ['./detalhes.component.css']
})
export class DetalhesComponent implements OnInit{

   Livro?: Livro;
   id!:number;

  constructor(private LivroService: LivroService, private route: ActivatedRoute, private router : Router) {

  }

  ngOnInit(): void {

      this.id =  Number(this.route.snapshot.paramMap.get("id"));

      this.LivroService.GetLivro( this.id).subscribe((data) => {
         const dados = data.dados;
         dados.genero = dados.genero;

         this.Livro = dados;
      });
  }
}
