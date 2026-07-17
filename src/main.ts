import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('TP-01 API REST - Products')
    .setDescription(
      [
        'API REST para la gestión de productos con almacenamiento en memoria.',
        '',
        '## Recurso Products',
        'CRUD completo sobre productos temporales (el arreglo se reinicia al reiniciar el servidor).',
        '',
        '### Campos del producto',
        '- **id**: identificador autoincremental',
        '- **name**: nombre del producto',
        '- **description**: descripción detallada',
        '- **price**: precio unitario',
        '- **stock**: cantidad disponible',
      ].join('\n'),
    )
    .setVersion('1.0')
    .addTag(
      'Products',
      'Operaciones CRUD sobre el recurso Products (GET, POST, PUT, PATCH, DELETE)',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    jsonDocumentUrl: 'api-json',
    yamlDocumentUrl: 'api-yaml',
    customSiteTitle: 'Products API - Swagger',
  });

  await app.listen(3000);
}
bootstrap();
