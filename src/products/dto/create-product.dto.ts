import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'Nombre comercial del producto a crear',
    example: 'Notebook Lenovo IdeaPad',
    type: String,
  })
  name: string;

  @ApiProperty({
    description: 'Descripción detallada del producto a crear',
    example: 'Notebook de 15 pulgadas con 16GB RAM y SSD de 512GB',
    type: String,
  })
  description: string;

  @ApiProperty({
    description: 'Precio unitario del producto en la moneda local',
    example: 1200.5,
    type: Number,
    minimum: 0,
  })
  price: number;

  @ApiProperty({
    description: 'Cantidad inicial disponible en inventario',
    example: 25,
    type: Number,
    minimum: 0,
  })
  stock: number;
}
