import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Dataservices } from './servicios/dataservices';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Api');
  characters: any[] = [];

  constructor(private ds: Dataservices) {}

  ngOnInit(): void {
    this.ds.getCharacters().subscribe((res: any) => {
      this.characters = res?.results || res || [];
    });
  }
}
