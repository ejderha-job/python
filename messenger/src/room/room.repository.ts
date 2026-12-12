import { InjectRepository } from '@nestjs/typeorm';
import { Room } from './entities/room.entity';
import { Repository } from 'typeorm';
import { RoomMember } from './entities/room-member.entity';

export class RoomRepository {
  constructor(
    @InjectRepository(Room)
    private roomRepository: Repository<Room>,
    @InjectRepository(RoomMember)
    private roomMemberRepository: Repository<RoomMember>,
  ) {}

  async getRoomsWithUserInfo() {
    return this.roomRepository
      .createQueryBuilder('room')
      .leftJoin('room.members', 'roomMembers', 'roomMembers.leftAt IS NULL')
      .leftJoin('roomMembers.user', 'user')
      .select(['room.id', 'room.title'])
      .addSelect('roomMembers.id')
      .addSelect(['user.id', 'user.email', 'roomMembers.isOwner'])
      .getMany();
  }

  async getRoomById(id: number) {
    return await this.roomRepository.findOneBy({ id });
  }

  async getJoinedRooms(userId: number): Promise<Pick<RoomMember, 'roomId'>[]> {
    return await this.roomMemberRepository.find({
      where: { userId },
      select: { roomId: true },
    });
  }

  async doesRoomMemberExist(userId: number, roomId: number): Promise<boolean> {
    return await this.roomMemberRepository
      .createQueryBuilder('room-member')
      .where('room-member.roomId = :roomId', { roomId })
      .andWhere('room-member.userId = :userId', { userId })
      .getExists();
  }
}
