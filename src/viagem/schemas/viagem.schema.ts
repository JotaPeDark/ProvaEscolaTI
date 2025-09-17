import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Destino } from 'src/destino/schemas/destino.schema';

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

    @Prop({ type: [{ type: Types.ObjectId, ref: 'Destino' }] })
  destinos: Destino[];

}

export const ViagemSchema = SchemaFactory.createForClass(Viagem);
