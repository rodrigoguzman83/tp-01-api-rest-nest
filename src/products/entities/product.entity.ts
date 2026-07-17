import { ApiProperty } from '@nestjs/swagger';

export class Product {
  @ApiProperty({
    description: 'Identificador único del producto (autoincremental)',
    example: 1,
    type: Number,
  })
  id: number;

  @ApiProperty({
    description: 'Nombre comercial del producto',
    example: 'Notebook Lenovo IdeaPad',
    type: String,
  })
  name: string;

  @ApiProperty({
    description: 'Descripción detallada del producto',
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
    description: 'Cantidad disponible en inventario',
    example: 25,
    type: Number,
    minimum: 0,
  })
  stock: number;
}
