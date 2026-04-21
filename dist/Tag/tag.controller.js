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
exports.TagController = void 0;
const common_1 = require("@nestjs/common");
const tag_service_1 = require("./tag.service");
const tag_dto_1 = require("./Dto/tag.dto");
let TagController = class TagController {
    constructor(tagService) {
        this.tagService = tagService;
    }
    async register(request, data) {
        return await this.tagService.listTag(data);
    }
    async createTag(request, data) {
        return await this.tagService.createTag(data, request.body);
    }
    async updateUserByAdmin(request, data) {
        return await this.tagService.updateTag(data, request.body);
    }
};
exports.TagController = TagController;
__decorate([
    (0, common_1.Post)('list-tag'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ skipMissingProperties: true, whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, tag_dto_1.ListTagDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('create-tag'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, tag_dto_1.CreateTagDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "createTag", null);
__decorate([
    (0, common_1.Post)('update-tag'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ skipMissingProperties: true, whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request,
        tag_dto_1.UpdateTagDto]),
    __metadata("design:returntype", Promise)
], TagController.prototype, "updateUserByAdmin", null);
exports.TagController = TagController = __decorate([
    (0, common_1.Controller)('tag'),
    __metadata("design:paramtypes", [tag_service_1.TagService])
], TagController);
//# sourceMappingURL=tag.controller.js.map