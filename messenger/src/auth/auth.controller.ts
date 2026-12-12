import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from 'src/users/dto/create-user';
import { UserService } from 'src/users/user.service';
import { type Response, type Request } from 'express';

interface IRequestWithCookies extends Request {
  cookies: {
    refresh_token: string;
  };
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly usersService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Get('confirm')
  async confirm(@Query('token') token: string) {
    await this.usersService.confirm(token);
  }

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    return await this.usersService.create(createUserDto);
  }

  @Post('refresh')
  async refresh(@Req() req: IRequestWithCookies, @Res() res: Response) {
    const refreshToken = req.cookies['refresh_token'];

    const { access_token, refresh_token } =
      await this.authService.refresh(refreshToken);

    res.cookie(
      'refresh_token',
      {
        refresh_token: refresh_token,
      },
      {
        httpOnly: true,
      },
    );

    res.send({ access_token });
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { access_token, refresh_token } = await this.authService.login(user);

    res.cookie(
      'refresh_token',
      {
        refresh_token: refresh_token,
      },
      {
        httpOnly: true,
      },
    );

    res.send({ access_token });
  }
}
