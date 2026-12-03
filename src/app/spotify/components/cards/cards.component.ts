import { Component } from '@angular/core';
import { CardComponent } from './card/card.component';
import { Card } from './card';

@Component({
  imports: [CardComponent],
  selector: 'app-cards',
  templateUrl: './cards.html',
})
export class Cards {
  protected cards: Card[]= [
    { id: 'p-1', genre: 'Music' },
    { id: 'p-2', genre: 'Audiobooks' },
    { id: 'p-3', genre: 'Rock' },
    { id: 'p-4', genre: 'Music' },
    { id: 'p-5', genre: 'Audiobooks' },
    { id: 'p-6', genre: 'Rock' },
    { id: 'p-7', genre: 'Music' },
    { id: 'p-8', genre: 'Audiobooks' },
    { id: 'p-9', genre: 'Rock' },
    { id: 'p-10', genre: 'Music' },
    { id: 'p-11', genre: 'Audiobooks' },
    { id: 'p-12', genre: 'Rock' }
  ];
}
