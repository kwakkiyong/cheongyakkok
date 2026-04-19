import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
function corsOrigin() {
    const raw = process.env.CORS_ORIGIN?.trim();
    if (!raw)
        return true;
    const list = raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    return list.length > 0 ? list : true;
}
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableCors({
        origin: corsOrigin(),
    });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
}
void bootstrap();
//# sourceMappingURL=main.js.map