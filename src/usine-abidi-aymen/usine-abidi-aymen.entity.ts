import { Entity, Column, ObjectIdColumn, BeforeInsert } from 'typeorm';
import { ObjectId } from 'mongodb';
import { BadRequestException } from '@nestjs/common';

@Entity()
export class UsineAbidiAymen {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  nom: string;

  @Column()
  dateConstruction: Date;

  @Column()
  statut: boolean;

  @Column()
  nbrEmployee: number;

  @BeforeInsert()
beforeInsert() {
  if (this.dateConstruction <= new Date()) {
    throw new BadRequestException('dateConstruction doit être supérieure à aujourd’hui');
  }
  this.nbrEmployee = (Number(this.nbrEmployee) || 0) + 10;
}

}
