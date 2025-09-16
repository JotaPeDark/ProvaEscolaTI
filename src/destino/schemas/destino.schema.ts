import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DestinoDocument = HydratedDocument<Destino>;

@Schema()
export class Destino {

    @Prop()
    nome: string;

}

export const DestinoSchema = SchemaFactory.createForClass(Destino);
