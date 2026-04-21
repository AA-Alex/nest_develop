"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkShiftModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_dto_1 = require("../User/Dto/user.dto");
const work_shift_controller_1 = require("./work_shift.controller");
const work_shift_service_1 = require("./work_shift.service");
const Middleware_1 = require("../Middleware");
const user_entity_1 = require("../User/Entity/user.entity");
const work_shift_ts_entity_1 = require("./Entity/work_shift.ts.entity");
const work_shift_user_entity_1 = require("./Entity/work_shift_user.entity");
let WorkShiftModule = class WorkShiftModule {
    configure(consumer) {
        consumer
            .apply((0, Middleware_1.faAuthSysMiddleware)(user_dto_1.AccessLevelT.brigadier))
            .forRoutes('work-shift/list-work-shift', 'work-shift/create-work-shift', 'work-shift/update-work-shift');
    }
};
exports.WorkShiftModule = WorkShiftModule;
exports.WorkShiftModule = WorkShiftModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, work_shift_ts_entity_1.WorkShift, work_shift_user_entity_1.WorkShiftUser])],
        controllers: [work_shift_controller_1.WorkShiftController],
        providers: [work_shift_service_1.WorkShiftService],
    })
], WorkShiftModule);
//# sourceMappingURL=work_shift.module.js.map