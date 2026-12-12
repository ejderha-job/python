import { Module } from '@nestjs/common';
import { ChatGeteway } from './chat.gateway';
import { AuthModule } from 'src/auth/auth.module';
import { ChatService } from './chat.service';
import { MessagesModule } from 'src/messages/messages.module';
import { RoomModule } from 'src/room/room.module';

@Module({
  providers: [ChatGeteway, ChatService],
  imports: [AuthModule, MessagesModule, RoomModule],
})
export class ChatModule {}
