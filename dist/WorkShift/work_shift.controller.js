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
exports.WorkShiftController = void 0;
const common_1 = require("@nestjs/common");
const work_shift_dto_1 = require("./Dto/work_shift.dto");
const work_shift_service_1 = require("./work_shift.service");
let WorkShiftController = class WorkShiftController {
    constructor(workShiftService) {
        this.workShiftService = workShiftService;
    }
    async createWorkShift(request, data) {
        return await this.workShiftService.createWorkShift(data, request.body);
    }
};
exports.WorkShiftController = WorkShiftController;
__decorate([
    (0, common_1.Post)('create-work-shift'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ skipMissingProperties: true, whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, work_shift_dto_1.CreateWorkShiftDTO]),
    __metadata("design:returntype", Promise)
], WorkShiftController.prototype, "createWorkShift", null);
exports.WorkShiftController = WorkShiftController = __decorate([
    (0, common_1.Controller)('work-shift'),
    __metadata("design:paramtypes", [work_shift_service_1.WorkShiftService])
], WorkShiftController);
//# sourceMappingURL=work_shift.controller.js.map