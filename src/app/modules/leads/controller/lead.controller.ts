import { Controller, Post } from '@nestjs/common';

@Controller('lead')
export class LeadController {
  @Post('create')
  createLead() {
    return 'create a lead';
  }
}
