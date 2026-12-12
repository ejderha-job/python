import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/entities/user.entity';
import { UserService } from 'src/users/user.service';
import * as bcrypt from 'bcrypt';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { SessionRepository } from './session.repository';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly sessionRepository: SessionRepository,
  ) {}

  private generateAccessToken({ id, email }: Pick<User, 'id' | 'email'>) {
    const payload = { email: email, sub: id };

    return this.jwtService.sign(payload);
  }

  private generateRefreshToken() {
    return randomBytes(64).toString('hex');
  }

  async login({ id, email }: User) {
    const refresh_token = this.generateRefreshToken();

    await this.sessionRepository.createSession({ refresh_token, userID: id });

    return {
      refresh_token,
      access_token: this.generateAccessToken({ email, id }),
    };
  }

  async validateToken(token: string) {
    return await this.jwtService.verifyAsync<JwtPayload>(token);
  }

  async refresh(refresh_token: string) {
    const session = await this.sessionRepository.getSession(refresh_token);

    if (!session) {
      throw new UnauthorizedException();
    }

    if (session.revokedAt) {
      await this.sessionRepository.revokeGroup(session.groupID);
      throw new UnauthorizedException();
    }

    if (new Date(Date.now()) > session.expiresAt) {
      throw new UnauthorizedException();
    }

    const email = await this.userService.findEmail(session?.userID);

    if (!email) {
      throw new UnauthorizedException();
    }

    const new_refresh_token = this.generateRefreshToken();

    await this.sessionRepository.revoke(session.id);

    await this.sessionRepository.createSession({
      refresh_token: new_refresh_token,
      userID: session.userID,
      groupID: session.groupID,
    });

    return {
      access_token: this.generateAccessToken({ email, id: session.userID }),
      refresh_token: new_refresh_token,
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.userService.findForAuth(email);

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    return user;
  }
}
