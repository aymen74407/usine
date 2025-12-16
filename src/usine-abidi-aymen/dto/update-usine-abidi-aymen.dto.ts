import { PartialType } from '@nestjs/mapped-types';
import { CreateUsineAbidiAymenDto } from './create-usine-abidi-aymen.dto';

export class UpdateUsineAbidiAymenDto extends PartialType(CreateUsineAbidiAymenDto) {}
