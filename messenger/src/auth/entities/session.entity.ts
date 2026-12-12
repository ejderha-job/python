import { User } from 'src/users/entities/user.entity';
import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Session {
  @PrimaryGeneratedColumn()
  id: number;
  @Index({ unique: true })
  @Column()
  refreshTokenHash: string;
  @ManyToOne(() => User, (user) => user.id)
  userID: User['id'];
  @Column()
  expiresAt: Date;
  @Column({ type: 'timestamp', nullable: true })
  revokedAt: Date | null;
  @Column({ type: 'timestamp', nullable: true })
  createdAt: Date | null;
  @Column()
  groupID: string;
}
