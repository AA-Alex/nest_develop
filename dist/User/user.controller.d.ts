import { UsersService } from './user.service';
import { RecreateUserTokenDto, updateUserPasswordDto, UserCreateDto } from './Dto/user.dto';
import { UpdateUserInfoDto } from './Dto/user_info.dto';
import { User } from './Entity/user.entity';
import { UserInfo } from './Entity/user_info.entity';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    createRootUser(): Promise<string>;
    getSelfInfo(request: Request, data: any): Promise<{
        user: User;
        user_info: UserInfo;
    }>;
    register(request: Request, data: UserCreateDto): Promise<{
        token: string;
    }>;
    login(request: Request, data: UserCreateDto): Promise<{
        token: string;
    }>;
    recreateUserToken(request: Request, data: RecreateUserTokenDto): Promise<{
        is_ok: boolean;
    }>;
    updateUserPassword(request: Request, data: updateUserPasswordDto): Promise<{
        is_ok: boolean;
        message: string;
        token: string;
    }>;
    updateUserInfo(request: Request, data: UpdateUserInfoDto): Promise<{
        is_ok: boolean;
        message: string;
    }>;
}
