import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set global prefix
  app.setGlobalPrefix('unicon');

  // Enable CORS
  app.enableCors();

  // Attach Microservice (TCP transport)
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: '0.0.0.0',
      port: 4001,
    },
  });

  // Start microservices and HTTP server
  await app.startAllMicroservices();
  await app.listen(3000, '0.0.0.0'); // listen on all interfaces

  console.log('HTTP API running at http://localhost:3000/unicon');
  console.log('HTTP API also accessible at http://192.168.100.5:3000/unicon');
  console.log('Microservice running on TCP port 4001');
}

bootstrap();
