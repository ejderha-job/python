import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Session } from './entities/session.entity';
import { createHash } from 'crypto';

class CreateSessionDTO {
  refresh_token: string;
  userID: number;
  groupID?: string;
}

export class SessionRepository {
  constructor(
    @InjectRepository(Session)
    private sessionRepository: Repository<Session>,
  ) {}

  getHash(input: string) {
    return createHash('sha256').update(input).digest('hex');
  }

  async createSession({ refresh_token, userID, groupID }: CreateSessionDTO) {
    await this.sessionRepository.save({
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 30 * 60 * 60 * 24 * 1000),
      userID,
      refreshTokenHash: this.getHash(refresh_token),
      groupID: groupID || crypto.randomUUID(),
    });
  }

  async getSession(refresh_token: string) {
    return await this.sessionRepository.findOne({
      where: {
        refreshTokenHash: this.getHash(refresh_token),
      },
    });
  }

  async revoke(sessionID: number) {
    await this.sessionRepository.update(sessionID, { revokedAt: new Date() });
  }

  async revokeGroup(groupID: string) {
    await this.sessionRepository.update({ groupID }, { revokedAt: new Date() });
  }
}
