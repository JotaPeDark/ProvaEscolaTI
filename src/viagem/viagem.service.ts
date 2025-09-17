import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateViagemDto } from './dto/create-viagem.dto';
import { UpdateViagemDto } from './dto/update-viagem.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Viagem } from './schemas/viagem.schema';

@Injectable()
export class ViagemService {
  private readonly ViagemService: ViagemService

  constructor(@InjectModel(Viagem.name) private viagemModel: Model<Viagem>) { }

  async create(createViagemDto: CreateViagemDto): Promise<Viagem> {
    const createdViagem = new this.viagemModel(createViagemDto);
    return createdViagem.save();
  }

  async findAll(): Promise<Viagem[]> {
    return this.viagemModel.find().exec();
  }

  async getViagem(ViagemId: string): Promise<Viagem> {
    const existingViagem = await this.viagemModel.findById(ViagemId).exec();
    if (!existingViagem) {
      throw new NotFoundException(`Viagem #${ViagemId} não encontrado`);
    }
    return existingViagem;
  }

  async addDestinoViagem(viagemId: string, destinoId: string): Promise<Viagem> {
    const viagem = await this.viagemModel.findById(viagemId);
    return this.getViagem(viagemId);
  }

  async removeDestinoViagem(viagemId: string, destinoId: string): Promise<Viagem> {
    const viagem = await this.viagemModel.findById(viagemId);
    return this.getViagem(viagemId);
  }

  async updateViagem(ViagemId: string, updateViagemDto: UpdateViagemDto): Promise<Viagem> {
    const existingViagem = await this.viagemModel.findByIdAndUpdate(ViagemId, updateViagemDto, { new: true });
    if (!existingViagem) {
      throw new NotFoundException(`Viagem #${ViagemId} não encontrado`);
    }
    return existingViagem;
  }

  async deleteViagem(ViagemId: string): Promise<Viagem> {
    const deletedViagem = await this.viagemModel.findByIdAndDelete(ViagemId);
    if (!deletedViagem) {
      throw new NotFoundException(`Viagem #${ViagemId} não encontrado`);
    }
    return deletedViagem;
  }
}