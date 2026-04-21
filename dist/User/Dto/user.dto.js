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
exports.updateUserPasswordDto = exports.RecreateUserTokenDto = exports.UserCreateDto = exports.UserDto = exports.AccessLevelT = void 0;
const class_validator_1 = require("class-validator");
var AccessLevelT;
(function (AccessLevelT) {
    AccessLevelT[AccessLevelT["root"] = 100] = "root";
    AccessLevelT[AccessLevelT["admin"] = 90] = "admin";
    AccessLevelT[AccessLevelT["boss"] = 50] = "boss";
    AccessLevelT[AccessLevelT["brigadier"] = 40] = "brigadier";
    AccessLevelT[AccessLevelT["noob"] = 0] = "noob";
    AccessLevelT[AccessLevelT["registered"] = 1] = "registered";
    AccessLevelT[AccessLevelT["banned"] = -1] = "banned";
})(AccessLevelT || (exports.AccessLevelT = AccessLevelT = {}));
class UserDto {
}
exports.UserDto = UserDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UserDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserDto.prototype, "login", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], UserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserDto.prototype, "pswd", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserDto.prototype, "token", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Number)
], UserDto.prototype, "access_lvl", void 0);
class UserCreateDto {
}
exports.UserCreateDto = UserCreateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserCreateDto.prototype, "login", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserCreateDto.prototype, "pswd", void 0);
class RecreateUserTokenDto {
}
exports.RecreateUserTokenDto = RecreateUserTokenDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], RecreateUserTokenDto.prototype, "user_id", void 0);
class updateUserPasswordDto {
}
exports.updateUserPasswordDto = updateUserPasswordDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], updateUserPasswordDto.prototype, "pswd", void 0);
//# sourceMappingURL=user.dto.js.map