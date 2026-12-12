import { Logger } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsException,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { MessageDTO } from './dto/message.dto';
import { type ChatSocket } from './interfaces/chat-socket.interface';

@WebSocketGateway({
  cors: {
    credentials: true,
    origin: '*',
  },
})
export class ChatGeteway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private readonly chatService: ChatService) {}

  private logger: Logger = new Logger(ChatGeteway.name);

  @WebSocketServer()
  server: Server;

  async handleConnection(client: Socket) {
    const result = await this.chatService.checkAuth(client);

    if (result?.sub) {
      const avalibleRoomsID = await this.chatService.getRooms(result?.sub);
      this.logger.log(avalibleRoomsID, result.email);
      await client.join(avalibleRoomsID);
    } else {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('msg_to_server')
  async handleMessage(
    @MessageBody() data: MessageDTO,
    @ConnectedSocket() client: ChatSocket,
  ) {
    const { roomID, text } = data;

    if (!client.rooms.has(String(roomID))) {
      this.logger.log('Пиздец');
      throw new WsException('Not a member of this room');
    }

    await this.chatService.onMessage({
      roomId: roomID,
      text,
      userId: client.data.user.sub,
    });

    this.server.to(String(roomID)).emit('msg_to_client', text);
  }
}
