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
exports.UserTagDto = exports.UpdateUserByAdminDto = exports.CreateUserByAdminDto = exports.ListUserDto = void 0;
const class_validator_1 = require("class-validator");
class ListUserDto {
}
exports.ListUserDto = ListUserDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "login", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "surname", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "display_name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], ListUserDto.prototype, "fathername", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.MaxLength)(7),
    __metadata("design:type", Number)
], ListUserDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], ListUserDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Max)(30),
    __metadata("design:type", Number)
], ListUserDto.prototype, "limit_page", void 0);
class CreateUserByAdminDto {
}
exports.CreateUserByAdminDto = CreateUserByAdminDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], CreateUserByAdminDto.prototype, "login", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], CreateUserByAdminDto.prototype, "pswd", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], CreateUserByAdminDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], CreateUserByAdminDto.prototype, "surname", void 0);
class UpdateUserByAdminDto {
}
exports.UpdateUserByAdminDto = UpdateUserByAdminDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateUserByAdminDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "login", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "pswd", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "surname", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "fathername", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(13),
    (0, class_validator_1.MinLength)(9),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Max)(50),
    __metadata("design:type", Number)
], UpdateUserByAdminDto.prototype, "access_lvl", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], UpdateUserByAdminDto.prototype, "display_name", void 0);
class UserTagDto {
}
exports.UserTagDto = UserTagDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UserTagDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UserTagDto.prototype, "tag_id", void 0);
//# sourceMappingURL=admin-user.dto.js.map