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
exports.UsersService = exports.secret = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./Entity/user.entity");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const user_info_entity_1 = require("./Entity/user_info.entity");
exports.secret = 'lsФмъ\\dk*&^счмисмч&*Tjh;(*jkjlo]орориваfJHjhs';
let UsersService = class UsersService {
    constructor(userRepository, userInfoRepository) {
        this.userRepository = userRepository;
        this.userInfoRepository = userInfoRepository;
        this.createNewToken = (id, lvl) => {
            const payload = { id, lvl };
            return jwt.sign(payload, exports.secret, { expiresIn: '3650d' });
        };
    }
    async createRootUser() {
        let message = 'не удалось создать root пользователя';
        const vExistUser = await this.userRepository.findOneBy({ login: 'alex' });
        if (vExistUser) {
            message = 'root пользователь уже существует, удаление возможно только вручную из БД';
        }
        else {
            const pswd = bcrypt.hashSync('123');
            const vUser = this.userRepository.create({ login: 'alex', access_lvl: 100, pswd });
            vUser.token = this.createNewToken(vUser.id, vUser.access_lvl);
            const vUpdateResult = await this.userRepository.save(vUser);
            const vUpdateResult2 = this.userInfoRepository.save({ user_id: vUser.id, display_name: 'alex' });
            if (vUser && vUpdateResult && vUpdateResult2) {
                message = 'root пользователь создан >>> ОБЯЗАТЕЛЬНО СМЕНИТЕ ПАРОЛЬ В МЕТОДЕ user/update-user-password<<<';
            }
        }
        return message;
    }
    async register(param) {
        param.login = param.login.toLowerCase();
        let sToken = null;
        let vExistUser = await this.userRepository.findOneBy({ login: param.login });
        if (vExistUser) {
            throw new common_1.HttpException('Пользователь с таким логином уже существует', common_1.HttpStatus.FORBIDDEN);
            vExistUser = await this.userRepository.findOneBy({ email: param.email });
        }
        else if (vExistUser && param.email) {
            throw new common_1.HttpException('Пользователь с таким email уже существует', common_1.HttpStatus.FORBIDDEN);
        }
        else {
            const vInsertData = {
                access_lvl: 1,
                pswd: bcrypt.hashSync(param.pswd, 13),
                login: param.login,
                email: param.email,
            };
            const vUser = await this.userRepository.save(vInsertData);
            sToken = this.createNewToken(vUser.id, vUser.access_lvl);
            vUser.token = sToken;
            await Promise.all([
                this.userRepository.save(vUser),
                this.userInfoRepository.save({ user_id: vUser.id, display_name: vUser.login }),
            ]);
        }
        return { token: sToken };
    }
    async updateUserInfo(param, req) {
        let isOk = false;
        let sMessage = 'Не удалось обновить информацию о пользователе';
        const idUser = req?.curr_user ?? 0;
        ;
        if (!idUser) {
            throw new common_1.HttpException('Текущий пользователь не опознан', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        let [vUserInfo, vUser] = await Promise.all([
            this.userInfoRepository.findOneBy({ user_id: idUser }),
            this.userRepository.findOneBy({ id: idUser }),
        ]);
        if (vUserInfo) {
            if (vUserInfo.user_id === idUser) {
                const vUpdateResult = await this.userInfoRepository.update(vUserInfo.id, param);
                if (vUpdateResult) {
                    isOk = true;
                    sMessage = 'Информация обновлена';
                }
            }
        }
        else {
            param.user_id = idUser;
            vUserInfo = await this.userInfoRepository.save(param);
            isOk = true;
            sMessage = 'Информация создана';
        }
        return { is_ok: isOk, message: sMessage };
    }
    async updateUserPassword(param, req) {
        let isOk = false;
        let sMessage = 'Не удалось сменить пароль';
        let sNewToken = '';
        const idUser = param?.curr_user ?? 0;
        if (idUser) {
            throw new common_1.HttpException('Текущий пользователь не опознан', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        const vUser = await this.userRepository.findOneBy({ id: idUser });
        if (!param.is_ok) {
            throw new common_1.HttpException('Не получено согласие от пользователя', common_1.HttpStatus.FORBIDDEN);
        }
        else if (vUser) {
            const sNewPswd = bcrypt.hashSync(param.pswd, 13);
            sNewToken = this.createNewToken(idUser, vUser.access_lvl);
            if (sNewToken) {
                const vUpdateResult = await this.userRepository.update(idUser, { token: sNewToken, pswd: sNewPswd });
                if (vUpdateResult) {
                    isOk = true;
                    sMessage = 'Пароль удачно обновлен';
                }
            }
        }
        return { is_ok: isOk, message: sMessage, token: sNewToken };
    }
    async recreateUserToken(idUser) {
        const vUser = await this.userRepository.findOneBy({ id: idUser });
        let isOk = false;
        if (vUser) {
            const sNewToken = this.createNewToken(idUser, vUser.access_lvl);
            if (sNewToken) {
                const vUpdateResult = await this.userRepository.update(idUser, { token: sNewToken });
                if (vUpdateResult) {
                    isOk = true;
                }
            }
        }
        return isOk;
    }
    async logIn(data) {
        let isCanLogin = false;
        let sToken = '';
        data.login = data.login.toLocaleLowerCase();
        const userInfo = await this.userRepository.findOneBy({ login: data.login });
        if (userInfo?.id && userInfo.pswd) {
            isCanLogin = await bcrypt.compare(data.pswd, userInfo.pswd);
        }
        if (isCanLogin) {
            sToken = this.createNewToken(userInfo.id, userInfo.access_lvl);
            await this.userRepository.update(userInfo.id, { token: sToken });
        }
        if (!sToken) {
            throw new common_1.HttpException('Ошибка при вводе логина или пароля', common_1.HttpStatus.FORBIDDEN);
        }
        return { token: sToken };
    }
    async getSelfInfo(data) {
        const idCurrUser = data?.curr_user ?? 0;
        if (!idCurrUser) {
            throw new common_1.HttpException('Вы не авторизованы', common_1.HttpStatus.UNAUTHORIZED);
        }
        const [vUser, vUserInfo] = await Promise.all([
            this.userRepository.findOneBy({ id: idCurrUser }),
            this.userInfoRepository.findOneBy({ user_id: idCurrUser }),
        ]);
        return { user: vUser, user_info: vUserInfo };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(user_info_entity_1.UserInfo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=user.service.js.map