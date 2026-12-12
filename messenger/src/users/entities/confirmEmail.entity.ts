import {
  Column,
  Entity,
  Index,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity()
export class ConfirmEmail {
  @PrimaryGeneratedColumn()
  id: string;

  @OneToOne(() => User, (user) => user.confirmEmail)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ default: false })
  isConfirm: boolean;

  @Column({ type: 'timestamp', nullable: true })
  expiredAt: Date;

  @Index()
  @Column({ type: 'varchar', nullable: true })
  confirmToken: string;
}
