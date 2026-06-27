import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../model/Produto';
import { ProdutoService } from '../../../services/produtos.services';
import { ProdutoForm } from './produto-form/produto-form';

@Component({
  selector: 'app-produtos',
  imports: [NgClass, FormsModule, ProdutoForm],
  templateUrl: './produtos.html',
  styles: ``,
})

export class Produtos implements OnInit {
  produtos: Produto[] = [];
  termoBusca: string = '';
  produtoSelecionado: Produto | null = null;

  get produtosFiltrados(): Produto[] {
    const termo = this.termoBusca.toLowerCase();
         
    return this.produtos.filter(p =>
      p.descricao.toLowerCase().includes(termo) ||
      p.codigo.toLowerCase().includes(termo)
    );

    

  }

  constructor(private produtoService: ProdutoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.produtoService.obterProdutos().subscribe(dados => {
      this.produtos = dados;
      this.cdr.detectChanges();
    });
  }

 adicionarProduto(produto: Produto): void {
    this.produtoService.adicionarProduto(produto).subscribe(() => {
      this.ngOnInit();
    });
  }

  atualizarProduto(produto: Produto): void {
    this.produtoService.atualizarProduto(produto).subscribe(() => {
      this.ngOnInit();
    });
  }

  mudaStatus(id: number): void {
    const produto = this.produtos.find(p => p.id === id);
    if (produto) {
      produto.ativo = !produto.ativo;
      this.atualizarProduto(produto);
    }
  }

  abrirModal(produto?: Produto ): void 
  {
    this.produtoSelecionado = produto 
    ? { ...produto }
    : { id: 0, codigo: '', descricao: '', preco: 0, quantidade: 0, imagem: '', ativo: true };
  }

  fecharModal(): void
  {
    this.produtoSelecionado = null;
  }

  onSalvar(produto: Produto): void 
  {
    if (produto.id){
      this.atualizarProduto(produto)      
    }
    else 
    {
      this.adicionarProduto(produto);
    }
    this.fecharModal();
  }

}
