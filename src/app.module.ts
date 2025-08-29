import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GocardlessModule } from './gocardless/gocardless.module';

@Module({
  imports: [GocardlessModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
