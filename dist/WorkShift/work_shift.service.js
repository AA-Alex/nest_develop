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
exports.WorkShiftService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../User/Entity/user.entity");
const work_shift_ts_entity_1 = require("./Entity/work_shift.ts.entity");
const work_shift_user_entity_1 = require("./Entity/work_shift_user.entity");
let WorkShiftService = class WorkShiftService {
    constructor(workShiftRepository, workShiftRepositoryUser, userRepository) {
        this.workShiftRepository = workShiftRepository;
        this.workShiftRepositoryUser = workShiftRepositoryUser;
        this.userRepository = userRepository;
    }
    async createWorkShift(param, req) {
        const aidUserWorker = param.list_user_id || [];
        if (!aidUserWorker.length) {
            throw new common_1.HttpException('Не указаны сотрудники для вызова', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        for (let i = 0; i < aidUserWorker.length; i++) {
            const idUserWorker = aidUserWorker[i];
            if (!idUserWorker || !Number(idUserWorker) || !Number.isInteger(idUserWorker) || idUserWorker <= 0) {
                throw new common_1.HttpException('Внутренняя ошибка, некорректные id сотрудников', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        let sResponse = '';
        const idUser = req?.curr_user ?? 0;
        const vWorkShift = await this.workShiftRepository.save({ ...param, user_id: idUser });
        if (vWorkShift?.id) {
            const aWorkShiftUserInsert = [];
            for (let i = 0; i < aidUserWorker.length; i++) {
                aWorkShiftUserInsert.push({
                    user_id: aidUserWorker[i],
                    work_shift_id: vWorkShift.id,
                });
            }
            const aWorkShiftUser = await this.workShiftRepositoryUser.save(aWorkShiftUserInsert);
            if (aWorkShiftUser?.length) {
                sResponse = 'Смена создана';
            }
            else {
                await this.workShiftRepository.delete({ id: vWorkShift.id });
            }
        }
        else {
            throw new common_1.HttpException('Ошибка при создании смены', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return sResponse;
    }
};
exports.WorkShiftService = WorkShiftService;
exports.WorkShiftService = WorkShiftService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(work_shift_ts_entity_1.WorkShift)),
    __param(1, (0, typeorm_1.InjectRepository)(work_shift_user_entity_1.WorkShiftUser)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], WorkShiftService);
//# sourceMappingURL=work_shift.service.js.map