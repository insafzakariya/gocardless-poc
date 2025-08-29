import { Test, TestingModule } from '@nestjs/testing';
import { GocardlessController } from './gocardless.controller';

describe('GocardlessController', () => {
  let controller: GocardlessController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GocardlessController],
    }).compile();

    controller = module.get<GocardlessController>(GocardlessController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
