import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { UsineAbidiAymen } from './usine-abidi-aymen.entity';
import { CreateUsineAbidiAymenDto } from './dto/create-usine-abidi-aymen.dto';
import { UpdateUsineAbidiAymenDto } from './dto/update-usine-abidi-aymen.dto';

@Injectable()
export class UsineAbidiAymenService {
  constructor(
    @InjectRepository(UsineAbidiAymen)
    private repo: Repository<UsineAbidiAymen>,
  ) {}

  async create(dto: CreateUsineAbidiAymenDto) {
    const usine = this.repo.create(dto);
    // save() => déclenche @BeforeInsert (donc +10)
    return await this.repo.save(usine);
  }

  async findAll() {
    return await this.repo.find();
  }

  async findOne(id: string) {
    const usine = await this.repo.findOne({
      where: { _id: new ObjectId(id) as any },
    });
    if (!usine) throw new NotFoundException('Usine not found');
    return usine;
  }

  async update(id: string, dto: UpdateUsineAbidiAymenDto) {
    const usine = await this.findOne(id);
    Object.assign(usine, dto);
    return await this.repo.save(usine);
  }

  async remove(id: string) {
    const usine = await this.findOne(id);
    return await this.repo.remove(usine);
  }
}
