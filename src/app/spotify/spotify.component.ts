import { Component } from '@angular/core';
import { Header } from './components/header/header.component';
import { Search } from './components/search/search.component';
import { Cards } from './components/cards/cards.component';

@Component({
  imports: [Header, Cards, Search],
  selector: 'app-spotify',
  templateUrl: './spotify.html',
})
export class Spotify {}
