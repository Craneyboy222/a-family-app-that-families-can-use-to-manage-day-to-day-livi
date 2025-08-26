import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity('Orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.orders)
  user: User;

  @OneToMany(() => Product, product => product)
  products: Product[];

  @Column('timestamp')
  orderDate: Date;

  @Column('decimal')
  totalAmount: number;

  @Column({ length: 50 })
  status: string;
}