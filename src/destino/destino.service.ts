import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDestinoDto } from './dto/create-destino.dto';
import { UpdateDestinoDto } from './dto/update-destino.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Destino } from './schemas/destino.schema';
import { Model } from 'mongoose';

@Injectable()
export class DestinoService {
  private readonly destinoService: DestinoService

  constructor(@InjectModel(Destino.name) private destinoModel: Model<Destino>) { }

  async create(createDestinoDto: CreateDestinoDto): Promise<Destino> {
    const createdDestino = new this.destinoModel(createDestinoDto);
    return createdDestino.save();
  }

  async findAll(): Promise<Destino[]> {
    return this.destinoModel.find().exec();
  }

  async getDestino(DestinoId: string): Promise<Destino> {
    const existingDestino = await this.destinoModel.findById(DestinoId).exec();
    if (!existingDestino) {
      throw new NotFoundException(`Destino #${DestinoId} não encontrado`);
    }
    return existingDestino;
  }

  async updateDestino(DestinoId: string, updateDestinoDto: UpdateDestinoDto): Promise<Destino> {
    const existingDestino = await this.destinoModel.findByIdAndUpdate(DestinoId, updateDestinoDto, { new: true });
    if (!existingDestino) {
      throw new NotFoundException(`Destino #${DestinoId} não encontrado`);
    }
    return existingDestino;
  }

  async deleteDestino(DestinoId: string): Promise<Destino> {
    const deletedDestino = await this.destinoModel.findByIdAndDelete(DestinoId);
    if (!deletedDestino) {
      throw new NotFoundException(`Destino #${DestinoId} não encontrado`);
    }
    return deletedDestino;
  }
}