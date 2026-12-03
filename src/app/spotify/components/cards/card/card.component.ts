import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-card',
  templateUrl: './card.html',
})
export class CardComponent {
  public genre = input<string>("");
}
