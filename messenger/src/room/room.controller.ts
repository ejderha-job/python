import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { RoomService } from './room.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { type IAuthenticatedRequest } from 'src/common/interfaces/AuthenticatedRequest.interface';
import { AddMemberDTO, CreateRoomDTO } from './dto/room.dto';

@Controller('')
@UseGuards(JwtAuthGuard)
export class RoomController {
  constructor(private roomService: RoomService) {}

  @Get('room')
  roomsList() {
    return this.roomService.getRoomsList();
  }

  @Post('room')
  createRoom(
    @Req() req: IAuthenticatedRequest,
    @Body() { title }: CreateRoomDTO,
  ) {
    const userID = req.user.userId;

    return this.roomService.createRoom(userID, title);
  }

  @Post('member')
  async addMember(@Body() { roomID, userID }: AddMemberDTO) {
    return await this.roomService.addMember(userID, roomID);
  }

  @Post('member/leave/:roomID')
  roomLeave(
    @Req() req: IAuthenticatedRequest,
    @Param('roomID', ParseIntPipe) roomID: number,
  ) {
    const userID = req.user.userId;

    return this.roomService.leave(userID, roomID);
  }
}
