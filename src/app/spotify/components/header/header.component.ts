import { Component, ElementRef, Signal, ViewChild, viewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  protected audioRef = viewChild<ElementRef<HTMLAudioElement>>('audioRef');

  protected isPlaying: boolean = false;
  protected isLogged: boolean = false;

  protected play(): void {
    this.isPlaying = true;
    const audioPlay = this.audioRef()!.nativeElement;
    audioPlay.play();
  }
  protected stop(): void {
    this.isPlaying = false;
    const audioPause = this.audioRef()!.nativeElement;
    audioPause.pause();
  }

  protected disconect(): void {
    this.isLogged = false;
  }

  protected conect(): void {
    this.isLogged = true;
  }
}
