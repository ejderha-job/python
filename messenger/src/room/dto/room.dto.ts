import { Type } from 'class-transformer';
import { IsInt, IsString } from 'class-validator';

export class AddMemberDTO {
  @Type(() => Number)
  @IsInt()
  roomID: number;
  @Type(() => Number)
  @IsInt()
  userID: number;
}

export class CreateRoomDTO {
  @IsString()
  title: string;
}