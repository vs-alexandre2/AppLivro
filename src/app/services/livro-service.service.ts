import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Livro } from '../models/Livros';
import { Response } from '../models/Response';

@Injectable({
  providedIn: 'root'
})
export class LivroService {

  private apiUrl = `${environment.baseApiUrl}/Livro`

  constructor(private http: HttpClient) { }


  GetLivros() : Observable<Response<Livro[]>> {
      return this.http.get<Response<Livro[]>>(this.apiUrl);
  }

  GetLivro(id: number) : Observable<Response<Livro>> {
    return this.http.get<Response<Livro>>(`${this.apiUrl}/${id}`);
  }

  CreateLivro(Livro: Livro) : Observable<Response<Livro[]>> {
    return this.http.post<Response<Livro[]>>(`${this.apiUrl}`, Livro);
  }

  EditLivro(Livro : Livro) : Observable<Response<Livro[]>> {
      return this.http.put<Response<Livro[]>>(`${this.apiUrl}`, Livro);
  }

  ExcluirLivro(id: number) : Observable<Response<Livro[]>>{
    return this.http.delete<Response<Livro[]>>(`${this.apiUrl}?id=${id}`)
  }
}
