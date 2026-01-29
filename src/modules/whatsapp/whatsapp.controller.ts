import { Controller, Post, Body } from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';

@Controller('whatsapp')
export class WhatsappController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @Post('embedded-signup')
  async embeddedSignup(@Body() body: { code: string }) {
    return this.whatsappService.handleEmbeddedSignup(body.code);
  }
}
