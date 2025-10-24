import { Module } from '@nestjs/common';
import { QuotesModule } from './quotes/quotes.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [QuotesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
