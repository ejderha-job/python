import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('UserService', () => {
  let service: UserService;
  let userRepo: {
    findOne: jest.Mock;
    find: jest.Mock;
    findOneBy: jest.Mock;
    save: jest.Mock;
    create: jest.Mock;
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  beforeEach(async () => {
    userRepo = {
      findOne: jest.fn(),
      find: jest.fn(),
      findOneBy: jest.fn(),
      save: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        { provide: getRepositoryToken(User), useValue: userRepo },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('get users list', async () => {
    const mockUser = {
      id: 1,
      name: 'Alex',
      email: 'ales@mail.ru',
      registeredAt: new Date(),
    };

    userRepo.find.mockResolvedValue([mockUser]);

    const result = await service.getUsers();

    expect(userRepo.find).toHaveBeenCalledWith({
      select: ['id', 'name', 'email', 'registeredAt'],
    });
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(mockUser);
  });

  it('find user by email', async () => {
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      registeredAt: new Date(),
      messages: [],
      RoomMember: [],
      sessions: [],
    };
    const email = 'john.doe@example.com';

    userRepo.findOne.mockResolvedValue(mockUser);
    const result = await service.findByEmail(email);

    expect(userRepo.findOne).toHaveBeenCalledWith({
      where: { email },
    });
    expect(result).toEqual(mockUser);
  });

  it('find email by userID', async () => {
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      registeredAt: new Date(),
      messages: [],
      RoomMember: [],
      sessions: [],
    };
    const userID = 2;

    userRepo.findOne.mockResolvedValue(mockUser);

    const result = await service.findEmail(userID);

    expect(result).toEqual(mockUser.email);
    expect(userRepo.findOne).toHaveBeenLastCalledWith({
      where: { id: userID },
      select: { email: true },
    });
  });

  it('find user only for auth purpose', async () => {
    const email = 'john.doe@example.com';
    const mockUser = {
      email: 'john.doe@example.com',
      password: 'xxx',
      id: 1,
    };

    userRepo.findOne.mockResolvedValue(mockUser);

    const result = await service.findForAuth(email);

    expect(result).toEqual(mockUser);
    expect(userRepo.findOne).toHaveBeenLastCalledWith({
      where: { email },
      select: { password: true, email: true, id: true },
    });
  });

  describe('update profile', () => {
    it('sucess', async () => {
      const prevUser = {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        registeredAt: new Date(),
        messages: [],
        RoomMember: [],
        sessions: [],
      };
      const newProfile = {
        name: 'alet',
      };
      const profileID = 1;

      userRepo.findOneBy.mockResolvedValue(prevUser);
      userRepo.save.mockImplementation((value: Partial<User>) => value);

      const result = await service.updateProfile(profileID, newProfile);

      expect(result).toEqual({ ...prevUser, name: newProfile.name });
      expect(userRepo.findOneBy).toHaveBeenCalledWith({ id: profileID });
      expect(userRepo.save).toHaveBeenCalledWith({
        ...prevUser,
        name: newProfile.name,
      });
    });

    it('not found profile', async () => {
      const newProfile = {
        name: 'alet',
      };
      const profileID = 1;

      userRepo.findOneBy.mockResolvedValue(null);

      await expect(
        service.updateProfile(profileID, newProfile),
      ).rejects.toThrow(NotFoundException);
    });
  });

  it('create new user', async () => {
    userRepo.create.mockImplementation((payload: User) => payload);
    userRepo.save.mockImplementation((payload: User) => payload);

    (bcrypt.genSalt as jest.Mock).mockResolvedValue('fakeSalt');
    (bcrypt.hash as jest.Mock).mockResolvedValue('fakeHash');

    const user = {
      email: 'john.doe@example.com',
      password: 'password123456',
      name: 'John Doe',
    };

    const res = await service.create(user);

    expect(res).toEqual({ ...user, password: 'fakeHash' });
    expect(bcrypt.genSalt).toHaveBeenCalled();
    expect(bcrypt.hash).toHaveBeenCalledWith(user.password, 'fakeSalt');
  });
});
