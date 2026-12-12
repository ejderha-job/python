import { CreateMessageDTO } from './../messages/dto/messeges.dto';
import { Injectable, Logger } from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { MessagesService } from 'src/messages/messages.service';
import { ChatSocket } from './interfaces/chat-socket.interface';
import { RoomService } from 'src/room/room.service';

@Injectable()
export class ChatService {
  private logger: Logger = new Logger(ChatService.name);

  constructor(
    private readonly authService: AuthService,
    private readonly messagesService: MessagesService,
    private readonly roomService: RoomService,
  ) {}

  async checkAuth(client: ChatSocket) {
    const token = client.handshake.auth?.token;

    if (!token) {
      return null;
    }

    try {
      const res = await this.authService.validateToken(token);
      client.data.user = res;
      this.logger.log(`res.sub: ${res.sub}`);
      return res;
    } catch {
      return null;
    }
  }

  getRooms(userID: number) {
    return this.roomService.getJoinedRooms(userID);
  }

  async onMessage(message: CreateMessageDTO) {
    this.logger.log(ChatService.name, 'сохранить сообщение в бд');
    await this.messagesService.create(message);
  }
}
