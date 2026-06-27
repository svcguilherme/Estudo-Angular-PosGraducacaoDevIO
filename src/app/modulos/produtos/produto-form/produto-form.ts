import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../../model/Produto';


@Component({
  selector: 'app-produto-form',
  imports: [FormsModule],
  templateUrl: './produto-form.html',
})


export class ProdutoForm implements OnChanges {

  form : Produto = this.produtoVazio();

  ngOnChanges(): void 
  {
    this.form = this.produto ? { ...this.produto} : this.produtoVazio(); 
  }

  @Input() produto : Produto | null = null;

  @Output() salvar = new EventEmitter<Produto>();
  @Output() fechar = new EventEmitter<void>();

  private produtoVazio() : Produto 
  {
    return {id : 0, codigo: '', descricao: '', preco: 0, quantidade: 0, imagem: '', ativo:true}
  }

  onSalvar() : void 
  {
    this.salvar.emit({ ...this.form});
  }

  onFechar(): void {
    this.fechar.emit();
  }

}
