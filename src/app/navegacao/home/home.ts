import { Component } from '@angular/core';
import { TooltipDirective } from 'ngx-bootstrap/tooltip';
import { AlertComponent } from 'ngx-bootstrap/alert';

@Component({
  selector: 'app-home',
  imports: [TooltipDirective, AlertComponent],
  templateUrl: './home.component.html',
  styles: ``,
})
export class Home {}
