import { Injectable } from '@nestjs/common';
import { QuotesRepository } from './quotes.repository';

@Injectable()
export class QuotesService {
  constructor(private readonly repo: QuotesRepository) {}

  findAll() {
    return this.repo.findAll();
  }

  getRandom() {
    return this.repo.findRandom();
  }
}
