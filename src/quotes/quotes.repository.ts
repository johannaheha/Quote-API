import { Injectable } from '@nestjs/common';
import { QUOTES, Quote } from './quotes.data';

@Injectable()
export class QuotesRepository {
  private readonly quotes: Quote[] = QUOTES;

  findAll(): Quote[] {
    // Array kopie schützt arraystruktur
    return [...this.quotes];
  }

  findRandom(): Quote {
    const index = Math.floor(Math.random() * this.quotes.length);
    return this.quotes[index];
  }
}
