"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("./User/Entity/user.entity");
const user_module_1 = require("./User/user.module");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const user_info_entity_1 = require("./User/Entity/user_info.entity");
const admin_user_module_1 = require("./Admin-user/admin-user.module");
const Config_1 = require("./Config/Config");
const user_tag_entity_1 = require("./User/Entity/user_tag.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: Config_1.dbConf.type,
                host: Config_1.dbConf.host,
                port: Config_1.dbConf.port,
                username: Config_1.dbConf.username,
                password: Config_1.dbConf.password,
                database: Config_1.dbConf.database,
                entities: [user_entity_1.User, user_info_entity_1.UserInfo, user_tag_entity_1.UserTag, Event,],
                synchronize: true,
            }),
            user_module_1.UserModule,
            admin_user_module_1.AdminUserModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map