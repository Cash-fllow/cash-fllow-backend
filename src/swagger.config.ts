import { DocumentBuilder } from '@nestjs/swagger';

export function buildSwaggerConfig() {
  return new DocumentBuilder()
    .setTitle('Cash-fllow API')
    .setDescription('Cash-fllow backend API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
}
