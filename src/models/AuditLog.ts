import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('AuditLogs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  action: string;

  @Column('text')
  entityName: string;

  @Column('int')
  entityId: number;

  @Column('text')
  changes: string;

  @Column('timestamp')
  timestamp: Date;
}