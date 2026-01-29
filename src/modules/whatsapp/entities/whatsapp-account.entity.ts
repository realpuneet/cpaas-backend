import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class WhatsappAccount {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  workspaceId!: string;

  @Column()
  businessId!: string;

  @Column()
  wabaId!: string;

  @Column()
  phoneNumberId!: string;

  @Column('text')
  accessToken!: string;
}
