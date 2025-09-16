import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ViagemDocument = HydratedDocument<Viagem>;

@Schema()
export class Viagem {

    @Prop()
    id: number;

    @Prop()
    dataSaida: Date;

    @Prop()
    dataChegada: Date;

    @Prop()
    valor: number;
}

export const ViagemSchema = SchemaFactory.createForClass(Viagem);
