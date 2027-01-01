var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';
export class CreateWorkspaceUserDto {
    email;
    role;
    name;
    password;
}
__decorate([
    IsEmail(),
    __metadata("design:type", String)
], CreateWorkspaceUserDto.prototype, "email", void 0);
__decorate([
    IsIn(['editor', 'viewer']),
    __metadata("design:type", String)
], CreateWorkspaceUserDto.prototype, "role", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateWorkspaceUserDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    MinLength(6),
    __metadata("design:type", String)
], CreateWorkspaceUserDto.prototype, "password", void 0);
//# sourceMappingURL=create-workspace-user.dto.js.map