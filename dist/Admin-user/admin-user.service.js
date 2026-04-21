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
exports.AdminUsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const user_entity_1 = require("../User/Entity/user.entity");
const user_info_entity_1 = require("../User/Entity/user_info.entity");
const user_service_1 = require("../User/user.service");
const user_tag_entity_1 = require("../User/Entity/user_tag.entity");
let AdminUsersService = class AdminUsersService {
    constructor(userRepository, userInfoRepository, userTagRepository) {
        this.userRepository = userRepository;
        this.userInfoRepository = userInfoRepository;
        this.userTagRepository = userTagRepository;
        this.createNewToken = (id, lvl) => {
            const payload = { id, lvl };
            return jwt.sign(payload, user_service_1.secret, { expiresIn: '3650d' });
        };
    }
    async listUser(param) {
        if (!param.page)
            param.page = 0;
        if (!param.limit_page)
            param.limit_page = 2;
        const sLimit = `LIMIT ${param.limit_page}`;
        const sOffset = `OFFSET ${param.page * param.limit_page}`;
        let sWhereOrAnd = 'WHERE';
        let sByLogin = 'WHERE u.login IS NOT NULL';
        if (param.login) {
            sByLogin = `${sWhereOrAnd} u.login like('%${param.login}%')`;
            sWhereOrAnd = 'AND';
        }
        let sByEmail = '';
        if (param.email) {
            sByLogin = `${sWhereOrAnd} u.email like('%${param.email}%')`;
            sWhereOrAnd = 'AND';
        }
        let sByName = '';
        if (param.name) {
            sByLogin = `${sWhereOrAnd} ui.name like('%${param.name}%')`;
            sWhereOrAnd = 'AND';
        }
        let sBySurname = '';
        if (param.surname) {
            sByLogin = `${sWhereOrAnd} ui.surname like('%${param.surname}%')`;
            sWhereOrAnd = 'AND';
        }
        let sByDisplayName = '';
        if (param.display_name) {
            sByLogin = `${sWhereOrAnd} ui.display_name like('%${param.display_name}%')`;
            sWhereOrAnd = 'AND';
        }
        let sByPhone = '';
        if (param.phone) {
            sByLogin = `${sWhereOrAnd} ui.phone like('%${param.phone}%')`;
            sWhereOrAnd = 'AND';
        }
        let sByUserId = '';
        if (param.user_id) {
            sByLogin = `${sWhereOrAnd} u.id = ${param.user_id}`;
            sWhereOrAnd = 'AND';
        }
        const sql = `
    FROM "user" u
    LEFT JOIN user_info ui ON ui.user_id = u.id
    ${sByLogin}
    ${sByEmail}
    ${sByName}
    ${sBySurname}
    ${sByDisplayName}
    ${sByPhone}
    ${sByUserId}
        `;
        const sqlSelect = `
    SELECT u.id AS user_id, u.login, u.access_lvl, u.email, ui.display_name, ui.name, ui.surname, ui.fathername, ui.phone 
    ${sql}
    ORDER BY u.id
    ${sOffset}
    ${sLimit}
    `;
        const aUserData = await this.userRepository.query(sqlSelect);
        const iCount = (await this.userRepository.query(`SELECT COUNT(u.id) AS cnt ${sql}`))[0]?.cnt ?? 0;
        let pagination = {
            curr_page: param.page,
            total: Number(iCount),
            page_total: Math.ceil(iCount / param.limit_page),
            page_limit: param.limit_page,
        };
        return { list_user: aUserData, pagination };
    }
    async createUser(param) {
        param.login = param.login.toLowerCase();
        let out = null;
        let vExistUser = await this.userRepository.findOneBy({ login: param.login });
        if (vExistUser) {
            throw new common_1.HttpException('Пользователь с таким логином уже существует', common_1.HttpStatus.FORBIDDEN);
        }
        else {
            param.pswd = bcrypt.hashSync(param.pswd, 13);
            const vUser = await this.userRepository.save({ ...param, access_lvl: 1 });
            vUser.token = this.createNewToken(vUser.id, vUser.access_lvl);
            const [vNewUser, vNewUserInfo] = await Promise.all([
                this.userRepository.save(vUser),
                this.userInfoRepository.save({ user_id: vUser.id, display_name: param.surname, surname: param.surname, name: param.name }),
            ]);
            out = { user: vNewUser, user_info: vNewUserInfo };
        }
        return out;
    }
    async updateUserInfo(param) {
        if (!param.user_id) {
            throw new common_1.HttpException('Не указан id пользователя', common_1.HttpStatus.FORBIDDEN);
        }
        const idUser = param.user_id;
        let isOk = false;
        let sMessage = 'Не удалось обновить информацию о пользователе';
        let [vUserInfo, vUser] = await Promise.all([
            this.userInfoRepository.findOneBy({ user_id: idUser }),
            this.userRepository.findOneBy({ id: idUser }),
        ]);
        if (!vUser) {
            throw new common_1.HttpException('Не удалось найти пользователя по id', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        if (param.login) {
            let vExistUser = await this.userRepository.findOneBy({ login: param.login });
            if (!vExistUser || (vExistUser.login && param.login === vExistUser.login)) {
                isOk = true;
            }
            else {
                throw new common_1.HttpException(`Пользователь с таким логином ${param.login} уже существует`, common_1.HttpStatus.FORBIDDEN);
            }
        }
        if (isOk) {
            if (param.pswd) {
                param.pswd = bcrypt.hashSync(param.pswd, 13);
                const sNewToken = this.createNewToken(vUser.id, vUser.access_lvl);
                await this.userRepository.update(idUser, { login: param.login, access_lvl: param.access_lvl, email: param.email, token: sNewToken });
            }
            else {
                await this.userRepository.update(idUser, { login: param.login, access_lvl: param.access_lvl, email: param.email });
            }
            if (vUserInfo) {
                const sDisplayName = param?.display_name || vUser.login;
                const vUpdateResult = await this.userInfoRepository.update(vUserInfo.id, { user_id: param.user_id, display_name: sDisplayName, name: param.name, surname: param.surname, fathername: param.fathername, phone: param.phone });
                if (vUpdateResult) {
                    isOk = true;
                    sMessage = 'Информация обновлена';
                }
            }
            else {
                param.user_id = idUser;
                vUser = await this.userRepository.findOneBy({ id: idUser });
                const sDisplayName = param?.display_name || vUser.login;
                vUserInfo = await this.userInfoRepository.save({ user_id: param.user_id, display_name: sDisplayName, name: param.name, surname: param.surname, fathername: param.fathername, phone: param.phone });
                isOk = true;
                sMessage = 'Информация создана';
            }
        }
        return { is_ok: isOk, message: sMessage };
    }
    async addUserTag(param) {
        let sMessage = 'Не удалось добавить тег пользователю';
        const vExistUserTag = await this.userTagRepository.findOneBy({ user_id: param.user_id, tag_id: param.tag_id });
        if (vExistUserTag) {
            throw new common_1.HttpException('Такой тег уже привязан к сотруднику', common_1.HttpStatus.FORBIDDEN);
        }
        else {
            const vInsertResult = await this.userTagRepository.save(param);
            if (vInsertResult) {
                sMessage = 'Тег успешно привязан к сотруднику';
            }
            else {
                throw new common_1.HttpException('Ошибка при добавлении тега сотруднику', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        return sMessage;
    }
    async delUserTag(param) {
        let sMessage = 'Не удалось добавить тег пользователю';
        const vExistUserTag = await this.userTagRepository.findOneBy({ user_id: param.user_id, tag_id: param.tag_id });
        if (!vExistUserTag) {
            throw new common_1.HttpException('Такой тег не привязан к сотруднику', common_1.HttpStatus.FORBIDDEN);
        }
        else {
            const vDeleteResult = await this.userTagRepository.delete(vExistUserTag.id);
            if (vDeleteResult) {
                sMessage = 'Тег успешно отвязан от сотрудника';
            }
            else {
                throw new common_1.HttpException('Ошибка при удалении тега у сотрудника', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        return sMessage;
    }
};
exports.AdminUsersService = AdminUsersService;
exports.AdminUsersService = AdminUsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(user_info_entity_1.UserInfo)),
    __param(2, (0, typeorm_1.InjectRepository)(user_tag_entity_1.UserTag)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AdminUsersService);
//# sourceMappingURL=admin-user.service.js.map