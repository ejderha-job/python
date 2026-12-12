import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RoomMember } from './room-member.entity';
import { Message } from 'src/messages/entities/message.entity';

@Entity()
export class Room {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  title: string;

  @OneToMany(() => RoomMember, (member) => member.room)
  members: RoomMember[];

  @OneToMany(() => Message, (mess) => mess.room)
  messages: Message[];
}
