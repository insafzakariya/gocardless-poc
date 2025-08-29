import { Module } from '@nestjs/common';
import { GocardlessService } from './gocardless.service';
import { GocardlessController } from './gocardless.controller';


@Module({
  providers: [GocardlessService],
  controllers: [GocardlessController]
})
export class GocardlessModule {}
