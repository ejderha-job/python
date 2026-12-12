import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller()
export class FaviconController {
  @Get('favicon.ico')
  @HttpCode(HttpStatus.NO_CONTENT)
  favicon(): void {}
}
