import { MigrationInterface, QueryRunner } from "typeorm";

export class LeftAt1783431625713 implements MigrationInterface {
    name = 'LeftAt1783431625713'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" ADD "leftAt" TIMESTAMP`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" DROP COLUMN "leftAt"`);
    }

}
