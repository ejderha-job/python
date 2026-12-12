import { MailerService } from '@nestjs-modules/mailer';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { Job } from 'bullmq';

interface IJob {
  email: string;
  token: string;
}

@Processor('email')
export class MailProcesser extends WorkerHost {
  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {
    super();
  }

  async process(job: Job<IJob>): Promise<any> {
    if (job.name === 'send-confirmation') {
      const { email, token } = job.data;
      const confirmUrl = `${this.configService.get('APP_URL')}/auth/confirm?token=${token}`;

      await this.mailerService.sendMail({
        to: email,
        from: this.configService.get('MAIL_FROM'),
        subject: 'Подтвердите email',
        html: `<p>Для подтверждения перейдите по ссылке: <a href="${confirmUrl}">${confirmUrl}</a></p>`,
      });
    }
  }
}
