import { Test, TestingModule } from '@nestjs/testing';
import { UsineAbidiAymenController } from './usine-abidi-aymen.controller';

describe('UsineAbidiAymenController', () => {
  let controller: UsineAbidiAymenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsineAbidiAymenController],
    }).compile();

    controller = module.get<UsineAbidiAymenController>(UsineAbidiAymenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
