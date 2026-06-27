import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styles: ``,
})
export class Footer {

  readonly descFooter = ' MeuProjeto  ' + new Date().getFullYear();
  
}
