import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Put,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({
    summary: 'Crear un nuevo producto',
    description:
      'Registra un producto en la base de datos en memoria. El `id` se genera de forma autoincremental.',
  })
  @ApiBody({
    type: CreateProductDto,
    description: 'Datos del producto a crear',
    examples: {
      notebook: {
        summary: 'Ejemplo: Notebook',
        value: {
          name: 'Notebook Lenovo IdeaPad',
          description: 'Notebook de 15 pulgadas con 16GB RAM y SSD de 512GB',
          price: 1200.5,
          stock: 25,
        },
      },
      mouse: {
        summary: 'Ejemplo: Mouse',
        value: {
          name: 'Mouse inalámbrico Logitech',
          description: 'Mouse ergonómico con batería recargable',
          price: 45.99,
          stock: 100,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Producto creado correctamente',
    type: Product,
  })
  @ApiBadRequestResponse({
    description: 'El cuerpo de la petición es inválido o incompleto',
  })
  create(@Body() createProductDto: CreateProductDto): Product {
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar todos los productos',
    description:
      'Devuelve el listado completo de productos almacenados en memoria. Si no hay productos, retorna un arreglo vacío.',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de productos obtenido correctamente',
    type: [Product],
  })
  findAll(): Product[] {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener un producto por ID',
    description:
      'Busca y retorna un producto específico a partir de su identificador numérico.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador numérico del producto',
    example: 1,
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Producto encontrado',
    type: Product,
  })
  @ApiNotFoundResponse({
    description: 'No existe un producto con el ID indicado',
  })
  findOne(@Param('id') id: string): Product {
    return this.productsService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Reemplazar/actualizar un producto (PUT)',
    description:
      'Actualiza los datos de un producto existente. Se pueden enviar uno o más campos del producto.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador numérico del producto a actualizar',
    example: 1,
    type: Number,
  })
  @ApiBody({
    type: UpdateProductDto,
    description: 'Campos del producto a actualizar',
    examples: {
      fullUpdate: {
        summary: 'Actualización completa',
        value: {
          name: 'Notebook Lenovo IdeaPad Pro',
          description: 'Modelo actualizado con 32GB RAM',
          price: 1500,
          stock: 10,
        },
      },
      priceOnly: {
        summary: 'Solo precio',
        value: {
          price: 999.99,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Producto actualizado correctamente',
    type: Product,
  })
  @ApiNotFoundResponse({
    description: 'No existe un producto con el ID indicado',
  })
  @ApiBadRequestResponse({
    description: 'El cuerpo de la petición es inválido',
  })
  replace(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Product {
    return this.productsService.update(+id, updateProductDto);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar parcialmente un producto (PATCH)',
    description:
      'Modifica solo los campos enviados en el body, dejando el resto sin cambios.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador numérico del producto a actualizar',
    example: 1,
    type: Number,
  })
  @ApiBody({
    type: UpdateProductDto,
    description: 'Campos parciales del producto a modificar',
    examples: {
      stockUpdate: {
        summary: 'Actualizar stock',
        value: {
          stock: 50,
        },
      },
      nameAndPrice: {
        summary: 'Actualizar nombre y precio',
        value: {
          name: 'Notebook Lenovo IdeaPad 3',
          price: 1100,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Producto actualizado correctamente',
    type: Product,
  })
  @ApiNotFoundResponse({
    description: 'No existe un producto con el ID indicado',
  })
  @ApiBadRequestResponse({
    description: 'El cuerpo de la petición es inválido',
  })
  update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Product {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Eliminar un producto',
    description:
      'Elimina un producto de la base de datos en memoria a partir de su ID. Retorna el producto eliminado.',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador numérico del producto a eliminar',
    example: 1,
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Producto eliminado correctamente',
    type: Product,
  })
  @ApiNotFoundResponse({
    description: 'No existe un producto con el ID indicado',
  })
  remove(@Param('id') id: string): Product {
    return this.productsService.remove(+id);
  }
}
