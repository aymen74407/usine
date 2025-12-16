import { Body, Controller, Delete, Get, Param, Patch, Post, UseInterceptors } from '@nestjs/common';
import { UsineAbidiAymenService } from './usine-abidi-aymen.service';
import { CreateUsineAbidiAymenDto } from './dto/create-usine-abidi-aymen.dto';
import { UpdateUsineAbidiAymenDto } from './dto/update-usine-abidi-aymen.dto';
import { ParseObjectIdPipe } from './pipes/parse-objectid.pipe';
import { UsineStatutAbidiAymenInterceptor } from '../usine-statut-abidi-aymen/usine-statut-abidi-aymen.interceptor';

@Controller('usines')
@UseInterceptors(UsineStatutAbidiAymenInterceptor)
export class UsineAbidiAymenController {
  constructor(private service: UsineAbidiAymenService) {}

  @Post()
  create(@Body() dto: CreateUsineAbidiAymenDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() dto: UpdateUsineAbidiAymenDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.service.remove(id);
  }
}
