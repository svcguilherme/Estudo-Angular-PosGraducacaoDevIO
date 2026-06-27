import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Produto } from "../app/model/Produto";
import { Observable } from "rxjs";

@Injectable()
export class ProdutoService{
 
    constructor (private http : HttpClient){}

    protected UrlServiceV1 : string = 'http://localhost:3000/';

    obterProdutos(): Observable<Produto[]> {
        return this.http.get<Produto[]>(this.UrlServiceV1 + 'produtos');
    }

    adicionarProduto(produto: Produto): Observable<Produto> {
        return this.http.post<Produto>(this.UrlServiceV1 + 'produtos', produto);
    }

    atualizarProduto(produto: Produto): Observable<Produto> {
        return this.http.put<Produto>(this.UrlServiceV1 + 'produtos/' + produto.id, produto);
    }
}