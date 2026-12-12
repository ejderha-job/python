import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class MessageDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  text: string;
  @IsNotEmpty()
  @MaxLength(1000)
  roomID: number;
}
