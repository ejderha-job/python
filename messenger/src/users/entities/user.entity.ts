import { Exclude } from 'class-transformer';
import { Session } from 'src/auth/entities/session.entity';
import { Message } from 'src/messages/entities/message.entity';
import { RoomMember } from 'src/room/entities/room-member.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  Index,
  OneToOne,
} from 'typeorm';
import { ConfirmEmail } from './confirmEmail.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Index({ unique: true })
  @Column({ unique: true })
  email: string;

  @CreateDateColumn()
  registeredAt: Date;

  @Exclude()
  @Column({ select: false })
  password: string;

  @OneToMany(() => Message, (message) => message.sender)
  messages: Message[];

  @OneToMany(() => RoomMember, (roomMember) => roomMember.user)
  RoomMember: RoomMember[];

  @OneToMany(() => Session, (session) => session.userID)
  sessions: Session[];

  @OneToOne(() => ConfirmEmail, (confirmEmail) => confirmEmail.user)
  confirmEmail: ConfirmEmail;
}
