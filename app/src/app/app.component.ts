import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {WebsocketService} from './services/websocket.service'
import {Subscription} from 'rxjs'
//@todo standalone: true for AppComponent, for User decide if standalone entry with imports, or separate standalones
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'app';
  private wsSub!: Subscription; //@todo unsubscribe

  constructor(private websocketService: WebsocketService) {
  }

  ngOnInit() {
    this.wsSub = this.websocketService.connect('ws://localhost:9334/notificationHub').subscribe(msg => {
      console.log("New message:", msg);
    });
  }
}
