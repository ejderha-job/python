import { MigrationInterface, QueryRunner } from "typeorm";

export class RoomsMigration1781858898117 implements MigrationInterface {
    name = 'RoomsMigration1781858898117'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "room" ("id" SERIAL NOT NULL, CONSTRAINT "PK_c6d46db005d623e691b2fbcba23" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "room_member" ("id" SERIAL NOT NULL, "roomId" integer, "userId" integer, CONSTRAINT "PK_88c309dceb14799c91aa5eeb40d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "room_member" ADD CONSTRAINT "FK_6940db8d5a7d65b077ccfacf95d" FOREIGN KEY ("roomId") REFERENCES "room"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "room_member" ADD CONSTRAINT "FK_6eb91357acd7efbd4f65d2375e1" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" DROP CONSTRAINT "FK_6eb91357acd7efbd4f65d2375e1"`);
        await queryRunner.query(`ALTER TABLE "room_member" DROP CONSTRAINT "FK_6940db8d5a7d65b077ccfacf95d"`);
        await queryRunner.query(`DROP TABLE "room_member"`);
        await queryRunner.query(`DROP TABLE "room"`);
    }

}
