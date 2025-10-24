import { Controller, Get } from '@nestjs/common';
import { QuotesService } from './quotes.service';
import type { Quote } from './quotes.data';

@Controller('quotes')
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  @Get()
  findAll(): Quote[] {
    return this.quotesService.findAll();
  }

  @Get('random')
  getRandom(): Quote {
    return this.quotesService.getRandom();
  }
}
