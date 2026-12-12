import { ConfirmEmail } from './entities/confirmEmail.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto, UpdateProfileDTO } from './dto/create-user';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { MailService } from '../mail/mail.service';

@Injectable()
export class UserService {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(ConfirmEmail)
    private readonly confirmEmail: Repository<ConfirmEmail>,
    private readonly mailerService: MailService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    const confirmToken = randomBytes(64).toString('hex');

    await this.mailerService.sendConfirmation(
      createUserDto.email,
      confirmToken,
    );

    await this.dataSource.transaction(async (manager) => {
      const userRepository = manager.getRepository(User);
      const confirmEmailRepository = manager.getRepository(ConfirmEmail);

      const user = userRepository.create({
        ...createUserDto,
        password: hashedPassword,
      });
      await userRepository.save(user);

      const confirmEmail = confirmEmailRepository.create({
        user,
        isConfirm: false,
        confirmToken,
        expiredAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
      await confirmEmailRepository.save(confirmEmail);
    });
  }

  async updateProfile(profileID: number, newProfile: UpdateProfileDTO) {
    const profile = await this.userRepository.findOneBy({ id: profileID });

    if (!profile) {
      throw new NotFoundException();
    }

    return this.userRepository.save(Object.assign(profile, newProfile));
  }

  findForAuth(email: string) {
    return this.userRepository.findOne({
      where: { email },
      select: { password: true, email: true, id: true },
    });
  }

  async findEmail(id: number) {
    const { email } =
      (await this.userRepository.findOne({
        where: { id },
        select: { email: true },
      })) || {};

    return email;
  }

  async findByEmail(email: string) {
    return await this.userRepository.findOne({ where: { email } });
  }

  async getUsers() {
    return await this.userRepository.find({
      select: ['id', 'name', 'email', 'registeredAt'],
    });
  }

  async confirm(confirmToken: string) {
    return await this.confirmEmail.update(
      { confirmToken, isConfirm: false },
      {
        isConfirm: true,
      },
    );
  }
}
