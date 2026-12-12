import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Room } from './room.entity';
import { User } from 'src/users/entities/user.entity';

@Entity()
@Index(['roomId', 'userId'], { unique: true })
export class RoomMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  roomId: number;

  @Column()
  userId: number;

  @ManyToOne(() => Room, (room) => room.members)
  @JoinColumn({ name: 'roomId' })
  room: Room;

  @ManyToOne(() => User, (user) => user.RoomMember)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ default: false })
  isOwner: boolean;

  @Column({ nullable: true, type: 'timestamp' })
  leftAt: Date | null;
}
