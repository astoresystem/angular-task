import { Injectable, NgZone } from '@angular/core';
import { Observable, Subject } from 'rxjs';

class WebSocketEvent {
  static fromString(value: string) {
    const data: WsMsg = JSON.parse(value);
    return WebSocketEvent.validate(data) && data;
  }

  static validate(data: WsMsg) {
    return data.hasOwnProperty('type') && data.hasOwnProperty('payload');
  }
}

export type ResponseType = 'ReceiveMessage' | 'SynchronizeUserFinished' | 'SynchronizeUserFailed'
export type RequestType = 'SynchronizeUser'
export interface WsMsg {
  type: ResponseType | RequestType;
  payload: any;
}

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private socket!: WebSocket;
  subject = new Subject<WsMsg>();

  constructor(private ngZone: NgZone) {}

  public connect(url: string): Observable<WsMsg> {
    this.socket = new WebSocket(url);

    this.socket.onmessage = (event) => {
      this.ngZone.run(() => {
        const wsMsg = WebSocketEvent.fromString(event.data);
        if (wsMsg !== false) {
          this.subject.next(wsMsg);
        }
      });
    };

    return this.subject.asObservable();
  }

  public sendMessage(msg: WsMsg) {
    if(this.socket && this.socket.readyState === WebSocket.OPEN){
      this.socket.send(JSON.stringify(msg));
    }
  }


}
