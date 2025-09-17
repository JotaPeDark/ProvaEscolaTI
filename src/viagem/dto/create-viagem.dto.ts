export class CreateViagemDto {

    id: number;
    dataSaida: Date;
    dataChegada: Date;
    valor: number;
    destinos?: string[];
    
}

export class PartialType {id: number;}