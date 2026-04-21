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
exports.UpdateWorkShiftDTO = exports.CreateWorkShiftDTO = exports.WorkShiftDTO = void 0;
const class_validator_1 = require("class-validator");
class WorkShiftDTO {
}
exports.WorkShiftDTO = WorkShiftDTO;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShiftDTO.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkShiftDTO.prototype, "comment", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShiftDTO.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkShiftDTO.prototype, "event_id", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShiftDTO.prototype, "call_date_start", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShiftDTO.prototype, "call_date_end", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShiftDTO.prototype, "created_at", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WorkShiftDTO.prototype, "updated_at", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], WorkShiftDTO.prototype, "list_user_id", void 0);
class CreateWorkShiftDTO {
}
exports.CreateWorkShiftDTO = CreateWorkShiftDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWorkShiftDTO.prototype, "comment", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateWorkShiftDTO.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateWorkShiftDTO.prototype, "event_id", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateWorkShiftDTO.prototype, "call_date_start", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateWorkShiftDTO.prototype, "call_date_end", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateWorkShiftDTO.prototype, "list_user_id", void 0);
class UpdateWorkShiftDTO {
}
exports.UpdateWorkShiftDTO = UpdateWorkShiftDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateWorkShiftDTO.prototype, "comment", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.MaxLength)(7),
    __metadata("design:type", Number)
], UpdateWorkShiftDTO.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.MaxLength)(7),
    __metadata("design:type", Number)
], UpdateWorkShiftDTO.prototype, "event_id", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateWorkShiftDTO.prototype, "call_date_start", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateWorkShiftDTO.prototype, "call_date_end", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], UpdateWorkShiftDTO.prototype, "list_user_id", void 0);
//# sourceMappingURL=work_shift.dto.js.map