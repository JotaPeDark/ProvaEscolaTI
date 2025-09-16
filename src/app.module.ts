import { Module } from '@nestjs/common';
import { ViagemModule } from './viagem/viagem.module';
import { DestinoModule } from './destino/destino.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [ViagemModule, DestinoModule, MongooseModule.forRoot('mongodb://localhost:27017/')],
  controllers: [],
  providers: [],
})
export class AppModule {}
