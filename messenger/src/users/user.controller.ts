import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { UserService } from './user.service';
import { UpdateProfileDTO } from './dto/create-user';
import { type IAuthenticatedRequest } from 'src/common/interfaces/AuthenticatedRequest.interface';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getUsers() {
    return await this.userService.getUsers();
  }

  @Patch()
  async updateProfile(
    @Body() newProfile: UpdateProfileDTO,
    @Req() req: IAuthenticatedRequest,
  ) {
    const userID = req.user.userId;

    return await this.userService.updateProfile(userID, newProfile);
  }
}
