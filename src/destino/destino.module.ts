import { Module } from '@nestjs/common';
import { DestinoService } from './destino.service';
import { DestinoController } from './destino.controller';
import { Destino, DestinoSchema } from './schemas/destino.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: Destino.name, schema: DestinoSchema }])],
  controllers: [DestinoController],
  providers: [DestinoService],
})
export class DestinoModule {}
