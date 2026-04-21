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
exports.TagService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tag_entity_1 = require("./Entity/tag.entity");
const user_entity_1 = require("../User/Entity/user.entity");
const user_info_entity_1 = require("../User/Entity/user_info.entity");
let TagService = class TagService {
    constructor(tagRepository, userRepository, userInfoRepository) {
        this.tagRepository = tagRepository;
        this.userRepository = userRepository;
        this.userInfoRepository = userInfoRepository;
    }
    async listTag(param) {
        if (!param.page)
            param.page = 0;
        if (!param.limit_page)
            param.limit_page = 30;
        const sLimit = `LIMIT ${param.limit_page}`;
        const sOffset = `OFFSET ${param.page * param.limit_page}`;
        let sByTagName = 'WHERE t.tag_name IS NOT NULL';
        if (param.tag_name) {
            sByTagName = `WHERE t.tag_name like('%${param.tag_name}%')`;
        }
        let sByUserId = '';
        if (param.user_id) {
            sByUserId = `AND t.user_id = ${param.user_id}`;
        }
        const sql = `
    SELECT t.*
    FROM "tag" t
    ${sByTagName}
    ${sByUserId}
    ORDER BY t.id ASC
    ${sOffset}
    ${sLimit}
    ;
    `;
        const aTagData = await this.tagRepository.query(sql);
        return aTagData;
    }
    async createTag(param, req) {
        param.tag_name = param.tag_name.toLowerCase();
        let sResponse = '';
        const idUser = req?.curr_user ?? 0;
        let vExistTag = await this.tagRepository.findOneBy({ tag_name: param.tag_name });
        if (vExistTag) {
            throw new common_1.HttpException('Тег с таким названием уже существует', common_1.HttpStatus.FORBIDDEN);
        }
        else {
            const vTag = await this.tagRepository.save({ ...param, user_id: idUser });
            if (vTag?.id) {
                sResponse = 'Тег создан';
            }
            else {
                throw new common_1.HttpException('Ошибка при создании тега', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        return sResponse;
    }
    async updateTag(param, req) {
        const idTag = param.tag_id;
        const idUser = req?.curr_user ?? 0;
        if (!idTag) {
            throw new common_1.HttpException('Не указан id тега', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        let isOk = false;
        let sMessage = 'Не удалось обновить информацию о теге';
        const vTag = await this.tagRepository.findOneBy({ id: idTag });
        if (!vTag) {
            throw new common_1.HttpException('Не удалось найти тег по id', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        if (param.tag_name) {
            param.tag_name = param.tag_name.toLocaleLowerCase();
            let vExistTag = await this.tagRepository.findOneBy({ tag_name: param.tag_name });
            if (!vExistTag || (vExistTag.tag_name && param.tag_name === vExistTag.tag_name)) {
                isOk = true;
            }
            else {
                throw new common_1.HttpException(`Тег с названием ${param.tag_name} уже существует`, common_1.HttpStatus.FORBIDDEN);
            }
        }
        if (isOk) {
            await this.tagRepository.update(idTag, { tag_name: param.tag_name, user_id: idUser });
            isOk = true;
            sMessage = 'Информация обновлена';
        }
        return { is_ok: isOk, message: sMessage };
    }
};
exports.TagService = TagService;
exports.TagService = TagService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(tag_entity_1.Tag)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(user_info_entity_1.UserInfo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TagService);
//# sourceMappingURL=tag.service.js.map