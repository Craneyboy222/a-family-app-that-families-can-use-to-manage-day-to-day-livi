import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('Notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.notifications)
  user: User;

  @Column('text')
  message: string;

  @Column('boolean', { default: false })
  isRead: boolean;

  @Column('timestamp')
  createdAt: Date;
}