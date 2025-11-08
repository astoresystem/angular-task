import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Subscription } from 'rxjs'
import { WebsocketService } from './services/websocket.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    MatSnackBarModule,
    TranslatePipe
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true
})
export class AppComponent implements OnInit, OnDestroy {
  title: Title = inject(Title);
  private translate = inject(TranslateService);
  private wsSub!: Subscription;


  constructor(
    private websocketService: WebsocketService,
    private snackBar: MatSnackBar,
  ) {
    this.title.setTitle('app')
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngOnInit() {
    this.wsSub = this.websocketService.connect('ws://localhost:9334/notificationHub').subscribe(msg => {
      if (msg.type === 'ReceiveMessage') {
        this.showToast(new Date(msg.payload).toString())
      }
      console.log("New message:", msg);
    });
  }

  showToast(msg: string) {
    this.snackBar.open(msg, 'OK', {duration: 5000})
  }

  ngOnDestroy() {
    this.wsSub.unsubscribe();
  }

}
