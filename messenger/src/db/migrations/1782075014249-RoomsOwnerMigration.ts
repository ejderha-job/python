import { MigrationInterface, QueryRunner } from "typeorm";

export class RoomsOwnerMigration1782075014249 implements MigrationInterface {
    name = 'RoomsOwnerMigration1782075014249'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" ADD "isOwner" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" DROP COLUMN "isOwner"`);
    }

}
