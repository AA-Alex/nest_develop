"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.faAuthSysMiddleware = faAuthSysMiddleware;
const jwt = require("jsonwebtoken");
const common_1 = require("@nestjs/common");
const user_service_1 = require("./User/user.service");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("./User/Entity/user.entity");
const typeorm_2 = require("typeorm");
function faAuthSysMiddleware(level) {
    let Middleware = class Middleware {
        constructor(userRepository) {
            this.userRepository = userRepository;
        }
        ;
        async use(req, resp, next) {
            console.log('\n\n');
            console.time('Время запроса: >>');
            console.log('url :>> ', req.baseUrl);
            console.log('пришло :>> ', req.body);
            let respStatus = 500;
            let parsedUserData = null;
            const sApiKey = String(req.headers.apikey);
            if (sApiKey?.length && level > 0) {
                try {
                    parsedUserData = jwt.verify(sApiKey, user_service_1.secret);
                    respStatus = 200;
                    if (parsedUserData?.id) {
                        const vUser = await this.userRepository.findOneBy({ id: parsedUserData.id });
                        if (vUser?.token !== sApiKey) {
                            console.timeEnd('Время запроса: >>');
                            console.log('Токен пользователя устарел!');
                            throw new Error('Токен пользователя устарел!');
                        }
                        console.log('Текущий пользователь :>> ', `id: ${vUser.id}  name: ${vUser.login}`);
                    }
                }
                catch (e) {
                    console.timeEnd('Время запроса: >>');
                    console.log(`Сломалось на проверке JWT\n ${e}`);
                    throw new common_1.HttpException('Ошибка сервера!', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                }
                if (!((parsedUserData?.lvl >= (level ?? 0)) || (parsedUserData?.lvl === 100)) && respStatus !== 500) {
                    console.timeEnd('Время запроса: >>');
                    console.log('Сломалось на проверке уровня доступа 1');
                    throw new common_1.HttpException('Ошибка доступа', common_1.HttpStatus.FORBIDDEN);
                }
            }
            else if (level === 0) {
                respStatus = 200;
            }
            resp.status(respStatus);
            if (respStatus === 200) {
                req.body.curr_user = parsedUserData?.id || 0;
                next();
            }
            else {
                console.timeEnd('Время запроса: >>');
                console.log('Сломалось на проверке уровня доступа 2');
                throw new common_1.HttpException('Ошибка доступа', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
            const getResponseLog = (res) => {
                const rawResponse = res.write;
                const rawResponseEnd = res.end;
                const chunkBuffers = [];
                res.write = (...chunks) => {
                    const resArgs = [];
                    for (let i = 0; i < chunks.length; i++) {
                        resArgs[i] = chunks[i];
                        if (!resArgs[i]) {
                            res.once('drain', res.write);
                            i--;
                        }
                    }
                    if (resArgs[0]) {
                        chunkBuffers.push(Buffer.from(resArgs[0]));
                    }
                    return rawResponse.apply(res, resArgs);
                };
                res.end = (...chunk) => {
                    const resArgs = [];
                    for (let i = 0; i < chunk.length; i++) {
                        resArgs[i] = chunk[i];
                    }
                    if (resArgs[0]) {
                        chunkBuffers.push(Buffer.from(resArgs[0]));
                    }
                    const body = Buffer.concat(chunkBuffers).toString('utf8');
                    const responseLog = body || {};
                    console.log('Ответ: >> ', responseLog);
                    rawResponseEnd.apply(res, resArgs);
                    return responseLog;
                };
            };
            getResponseLog(resp);
            console.timeEnd('Время запроса: >>');
            console.log('\n\n');
        }
    };
    Middleware = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
        __metadata("design:paramtypes", [typeorm_2.Repository])
    ], Middleware);
    return (0, common_1.mixin)(Middleware);
}
//# sourceMappingURL=Middleware.js.map