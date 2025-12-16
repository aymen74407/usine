import { Type } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsNumber, IsString, Max, Min, MinDate } from 'class-validator';

export class CreateUsineAbidiAymenDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @Type(() => Date)
  @MinDate(new Date())
  dateConstruction: Date;

  @IsBoolean()
  statut: boolean;

 @Type(() => Number)
@IsNumber()
@Min(1)
@Max(100)
nbrEmployee: number;

}
