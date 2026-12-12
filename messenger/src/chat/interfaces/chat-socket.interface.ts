import { Socket } from 'socket.io';
import { JwtPayload } from 'src/auth/interfaces/jwt-payload.interface';

export interface ChatSocket extends Socket {
  data: {
    user: JwtPayload;
  };
}
