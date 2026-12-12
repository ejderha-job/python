import { IJWTInterface } from './JWT.interface';
import { Request } from 'express';

export interface IAuthenticatedRequest extends Request {
  user: IJWTInterface;
}
