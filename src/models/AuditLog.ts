import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  entity: string;

  @Column({ type: 'text' })
  action: string;

  @Column({ type: 'jsonb' })
  details: object;

  @CreateDateColumn()
  createdAt: Date;
}