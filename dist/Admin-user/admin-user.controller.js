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
exports.AdminUsersController = void 0;
const common_1 = require("@nestjs/common");
const admin_user_service_1 = require("./admin-user.service");
const admin_user_dto_1 = require("./Dto/admin-user.dto");
let AdminUsersController = class AdminUsersController {
    constructor(adminUsersService) {
        this.adminUsersService = adminUsersService;
    }
    async listUser(request, data) {
        return await this.adminUsersService.listUser(data);
    }
    async createUserByAdmin(request, data) {
        return await this.adminUsersService.createUser(data);
    }
    async updateUserByAdmin(request, data) {
        return await this.adminUsersService.updateUserInfo(data);
    }
    async addUserTag(request, data) {
        return await this.adminUsersService.addUserTag(data);
    }
    async delUserTag(request, data) {
        return await this.adminUsersService.delUserTag(data);
    }
};
exports.AdminUsersController = AdminUsersController;
__decorate([
    (0, common_1.Post)('list-user'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ skipMissingProperties: true, whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, admin_user_dto_1.ListUserDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "listUser", null);
__decorate([
    (0, common_1.Post)('create-user'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, admin_user_dto_1.CreateUserByAdminDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "createUserByAdmin", null);
__decorate([
    (0, common_1.Post)('update-user'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ skipMissingProperties: true, whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request,
        admin_user_dto_1.UpdateUserByAdminDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "updateUserByAdmin", null);
__decorate([
    (0, common_1.Post)('add-user-tag'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, admin_user_dto_1.UserTagDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "addUserTag", null);
__decorate([
    (0, common_1.Post)('del-user-tag'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, admin_user_dto_1.UserTagDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "delUserTag", null);
exports.AdminUsersController = AdminUsersController = __decorate([
    (0, common_1.Controller)('admin-user'),
    __metadata("design:paramtypes", [admin_user_service_1.AdminUsersService])
], AdminUsersController);
//# sourceMappingURL=admin-user.controller.js.map