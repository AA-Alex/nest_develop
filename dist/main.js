"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const Config_1 = require("./Config/Config");
async function start() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.enableCors();
    await app.listen(Config_1.core.port, () => console.log(`Server started on port = ${Config_1.core.port}`));
}
start();
//# sourceMappingURL=main.js.map