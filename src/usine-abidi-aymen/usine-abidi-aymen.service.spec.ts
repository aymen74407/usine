import { Test, TestingModule } from '@nestjs/testing';
import { UsineAbidiAymenService } from './usine-abidi-aymen.service';

describe('UsineAbidiAymenService', () => {
  let service: UsineAbidiAymenService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineAbidiAymenService],
    }).compile();

    service = module.get<UsineAbidiAymenService>(UsineAbidiAymenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
