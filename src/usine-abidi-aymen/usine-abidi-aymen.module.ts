import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineAbidiAymen } from './usine-abidi-aymen.entity';
import { UsineAbidiAymenService } from './usine-abidi-aymen.service';
import { UsineAbidiAymenController } from './usine-abidi-aymen.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UsineAbidiAymen])],
  providers: [UsineAbidiAymenService],
  controllers: [UsineAbidiAymenController],
})
export class UsineAbidiAymenModule {}
