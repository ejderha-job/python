import { RoomRepository } from './room.repository';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Room } from './entities/room.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, IsNull, Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { RoomMember } from './entities/room-member.entity';

@Injectable()
export class RoomService {
  constructor(
    private dataSource: DataSource,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(RoomMember)
    private roomMemberRepo: Repository<RoomMember>,
    private roomRepository: RoomRepository,
  ) {}

  async getJoinedRooms(userID: number): Promise<string[]> {
    return (await this.roomRepository.getJoinedRooms(userID)).map(
      ({ roomId }) => `${roomId}`,
    );
  }

  getRoomsList(): Promise<Room[]> {
    return this.roomRepository.getRoomsWithUserInfo();
  }

  async leave(userID: number, roomID: number) {
    const user = await this.roomMemberRepo.findOneBy({ id: userID });

    if (user?.isOwner) {
      throw new BadRequestException();
    }

    const result = await this.roomMemberRepo.update(
      { roomId: roomID, userId: userID, leftAt: IsNull() },
      { leftAt: new Date() },
    );

    if (result.affected === 0) {
      throw new NotFoundException();
    }
  }

  async addMember(userId: number, roomId: number) {
    const room = await this.roomRepository.getRoomById(roomId);
    const user = await this.userRepository.findOneBy({ id: userId });

    if (!room || !user) {
      throw new NotFoundException();
    }

    await this.roomMemberRepo.upsert(
      { roomId, userId, isOwner: false, leftAt: null },
      ['userId', 'roomId'],
    );

    return await this.roomRepository.getRoomsWithUserInfo();
  }

  async createRoom(creatorID: number, title: string) {
    const userCreator = await this.userRepository.existsBy({
      id: creatorID,
    });

    if (!userCreator) throw new NotFoundException();

    await this.dataSource.transaction(async (manager) => {
      const roomRepo = manager.getRepository(Room);
      const roomMember = manager.getRepository(RoomMember);

      const room = await roomRepo.save({ title });

      await roomMember.save({
        isOwner: true,
        roomId: room.id,
        userId: creatorID,
      });

      return room;
    });
  }
}
