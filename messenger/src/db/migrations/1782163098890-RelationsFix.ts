import { MigrationInterface, QueryRunner } from "typeorm";

export class RelationsFix1782163098890 implements MigrationInterface {
    name = 'RelationsFix1782163098890'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" DROP CONSTRAINT "FK_6940db8d5a7d65b077ccfacf95d"`);
        await queryRunner.query(`ALTER TABLE "room_member" DROP CONSTRAINT "FK_6eb91357acd7efbd4f65d2375e1"`);
        await queryRunner.query(`ALTER TABLE "room_member" ALTER COLUMN "roomId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "room_member" ALTER COLUMN "userId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "room_member" ADD CONSTRAINT "FK_6940db8d5a7d65b077ccfacf95d" FOREIGN KEY ("roomId") REFERENCES "room"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "room_member" ADD CONSTRAINT "FK_6eb91357acd7efbd4f65d2375e1" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "room_member" DROP CONSTRAINT "FK_6eb91357acd7efbd4f65d2375e1"`);
        await queryRunner.query(`ALTER TABLE "room_member" DROP CONSTRAINT "FK_6940db8d5a7d65b077ccfacf95d"`);
        await queryRunner.query(`ALTER TABLE "room_member" ALTER COLUMN "userId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "room_member" ALTER COLUMN "roomId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "room_member" ADD CONSTRAINT "FK_6eb91357acd7efbd4f65d2375e1" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "room_member" ADD CONSTRAINT "FK_6940db8d5a7d65b077ccfacf95d" FOREIGN KEY ("roomId") REFERENCES "room"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
