import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUser1698765432100 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'users',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'email',
                        type: 'varchar',
                        isUnique: true,
                        isNullable: false
                    },
                    {
                        name: 'password',
                        type: 'varchar',
                        isNullable: false
                    },
                    {
                        name: 'firstName',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'lastName',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'address',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'phoneNumber',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'gender',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'image',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'roleId',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'positionId',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'createdAt',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                        isNullable: false
                    },
                    {
                        name: 'updatedAt',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                        onUpdate: 'CURRENT_TIMESTAMP',
                        isNullable: false
                    }
                ]
            }),
            true
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('users');
    }
}