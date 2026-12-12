import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from 'src/messages/entities/message.entity';
import { Repository } from 'typeorm';
import { CreateMessageDTO } from './dto/messeges.dto';

@Injectable()
export class MessagesService {
  private readonly logger = new Logger(MessagesService.name);

  constructor(
    @InjectRepository(Message)
    private messagesRepository: Repository<Message>,
  ) {}

  findAll() {
    return this.messagesRepository.find({
      relations: { sender: true },
      select: {
        id: true,
        text: true,
        sender: { email: true, id: true, name: true },
        roomId: true,
      },
    });
  }

  findOne(id: number) {
    return this.messagesRepository.findOneBy({ id });
  }

  async create(messege: CreateMessageDTO) {
    this.logger.log(`Creating message: ${messege.text}`);

    const message = this.messagesRepository.create({
      ...messege,
      sender: { id: messege.userId },
    });

    const savedMessage = await this.messagesRepository.save(message);
    this.logger.log(`Message created: ${savedMessage.id}`);

    return savedMessage;
  }
}
