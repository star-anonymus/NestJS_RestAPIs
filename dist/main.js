"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('noodle');
    app.enableCors();
    app.connectMicroservice({
        transport: microservices_1.Transport.TCP,
        options: {
            host: '0.0.0.0',
            port: 4001,
        },
    });
    await app.startAllMicroservices();
    await app.listen(3000, '0.0.0.0');
    console.log('HTTP API running at http://localhost:3000/noodle');
    console.log('HTTP API also accessible at http://192.168.100.5:3000/noodle');
    console.log('Microservice running on TCP port 4001');
}
bootstrap();
//# sourceMappingURL=main.js.map