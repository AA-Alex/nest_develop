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
exports.EventService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const event_entity_1 = require("./Entity/event.entity");
const user_entity_1 = require("../User/Entity/user.entity");
const user_info_entity_1 = require("../User/Entity/user_info.entity");
let EventService = class EventService {
    constructor(eventRepository, userRepository, userInfoRepository) {
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.userInfoRepository = userInfoRepository;
    }
    async listEvent(param) {
        if (!param.page)
            param.page = 0;
        if (!param.limit_page)
            param.limit_page = 30;
        const sLimit = `LIMIT ${param.limit_page}`;
        const sOffset = `OFFSET ${param.page * param.limit_page}`;
        let sByEventName = 'WHERE t.event_name IS NOT NULL';
        if (param.event_name) {
            sByEventName = `WHERE t.event_name like('%${param.event_name}%')`;
        }
        let sByUserId = '';
        if (param.user_id) {
            sByUserId = `AND t.user_id = ${param.user_id}`;
        }
        const sql = `
    SELECT t.*
    FROM "event" t
    ${sByEventName}
    ${sByUserId}
    ORDER BY t.id ASC
    ${sOffset}
    ${sLimit}
    ;
    `;
        const aEventData = await this.eventRepository.query(sql);
        return aEventData;
    }
    async createEvent(param, req) {
        param.event_name = param.event_name.toLowerCase();
        let sResponse = '';
        const idUser = req?.curr_user ?? 0;
        if (!idUser) {
            throw new common_1.HttpException('Текущий пользователь не опознан', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        let vExistEvent = await this.eventRepository.findOneBy({ event_name: param.event_name });
        if (vExistEvent) {
            throw new common_1.HttpException('Событие с таким названием уже существует', common_1.HttpStatus.FORBIDDEN);
        }
        else {
            const vEvent = await this.eventRepository.save({ ...param, user_id: idUser });
            if (vEvent?.id) {
                sResponse = 'Событие создано';
            }
            else {
                throw new common_1.HttpException('Ошибка при создании события', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        return sResponse;
    }
    async updateEvent(param, req) {
        const idEvent = param.event_id;
        const idUser = req?.curr_user ?? 0;
        if (!idUser) {
            throw new common_1.HttpException('Текущий пользователь не опознан', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        if (!idEvent) {
            throw new common_1.HttpException('Не указан id события', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        let isOk = false;
        let sMessage = 'Не удалось обновить информацию о событии';
        const vEvent = await this.eventRepository.findOneBy({ id: idEvent });
        if (!vEvent) {
            throw new common_1.HttpException('Не удалось найти событие по id', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        if (param.event_name) {
            param.event_name = param.event_name.toLowerCase();
            let vExistEvent = await this.eventRepository.findOneBy({ event_name: param.event_name });
            if (!vExistEvent || (vExistEvent.event_name && param.event_name === vExistEvent.event_name)) {
                isOk = true;
            }
            else {
                throw new common_1.HttpException(`Событие с названием ${param.event_name} уже существует`, common_1.HttpStatus.FORBIDDEN);
            }
        }
        if (isOk) {
            await this.eventRepository.update(idEvent, { event_name: param.event_name, user_id: idUser });
            isOk = true;
            sMessage = 'Информация обновлена';
        }
        return { is_ok: isOk, message: sMessage };
    }
};
exports.EventService = EventService;
exports.EventService = EventService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(user_info_entity_1.UserInfo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EventService);
//# sourceMappingURL=event.service.js.map