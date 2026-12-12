import { MigrationInterface, QueryRunner } from "typeorm";

export class RoomMesseges1782244654300 implements MigrationInterface {
    name = 'RoomMesseges1782244654300'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "message" ADD "roomId" integer`);
        await queryRunner.query(`CREATE INDEX "IDX_5d449efcd8196400ca24d3f8ec" ON "room_member" ("roomId", "userId") `);
        await queryRunner.query(`ALTER TABLE "message" ADD CONSTRAINT "FK_fdfe54a21d1542c564384b74d5c" FOREIGN KEY ("roomId") REFERENCES "room"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "message" DROP CONSTRAINT "FK_fdfe54a21d1542c564384b74d5c"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_5d449efcd8196400ca24d3f8ec"`);
        await queryRunner.query(`ALTER TABLE "message" DROP COLUMN "roomId"`);
    }

}
