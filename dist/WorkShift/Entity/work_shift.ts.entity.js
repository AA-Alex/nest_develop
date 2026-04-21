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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkShift = void 0;
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
let WorkShift = class WorkShift {
};
exports.WorkShift = WorkShift;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], WorkShift.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'дата вызова на смену' }),
    (0, class_validator_1.IsDateString)(),
    (0, typeorm_1.Index)('call_date_start_indx'),
    __metadata("design:type", String)
], WorkShift.prototype, "call_date_start", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'дата окончания смены', nullable: true }),
    (0, class_validator_1.IsDateString)(),
    (0, typeorm_1.Index)('call_date_end_indx'),
    __metadata("design:type", String)
], WorkShift.prototype, "call_date_end", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'пользователь который создал смену' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShift.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'id события из таблицы event' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShift.prototype, "event_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'Не обязательный комментарий к смене', default: '' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkShift.prototype, "comment", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: () => "CURRENT_TIMESTAMP" }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShift.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: () => 'on update current_timestamp()' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShift.prototype, "updated_at", void 0);
exports.WorkShift = WorkShift = __decorate([
    (0, typeorm_1.Entity)()
], WorkShift);
//# sourceMappingURL=work_shift.ts.entity.js.map