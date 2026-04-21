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
exports.WorkShiftUser = void 0;
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
let WorkShiftUser = class WorkShiftUser {
};
exports.WorkShiftUser = WorkShiftUser;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], WorkShiftUser.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'пользователь который вызван смену' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShiftUser.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ comment: 'id события из таблицы work_shift' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShiftUser.prototype, "work_shift_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: () => "CURRENT_TIMESTAMP" }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShiftUser.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: () => 'on update current_timestamp()' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShiftUser.prototype, "updated_at", void 0);
exports.WorkShiftUser = WorkShiftUser = __decorate([
    (0, typeorm_1.Entity)()
], WorkShiftUser);
//# sourceMappingURL=work_shift_user.entity.js.map