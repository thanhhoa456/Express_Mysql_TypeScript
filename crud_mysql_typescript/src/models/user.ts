import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ nullable: true })
    firstName?: string;

    @Column({ nullable: true })
    lastName?: string;

    @Column({ nullable: true })
    address?: string;

    @Column({ nullable: true })
    phoneNumber?: string;

    @Column({ type: 'boolean', nullable: true })
    gender?: boolean;

    @Column({ nullable: true })
    image?: string;

    @Column({ nullable: true })
    roleId?: string;

    @Column({ nullable: true })
    positionId?: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt!: Date; // Add ! to indicate TypeORM will initialize

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updatedAt!: Date; // Add ! to indicate TypeORM will initialize
}