import { AdminUsersService } from './admin-user.service';
import { UserTagDto, CreateUserByAdminDto, ListUserDto, UpdateUserByAdminDto } from './Dto/admin-user.dto';
import { User } from 'src/User/Entity/user.entity';
import { UserInfo } from 'src/User/Entity/user_info.entity';
import { PaginationI } from 'src/main';
export declare class AdminUsersController {
    private readonly adminUsersService;
    constructor(adminUsersService: AdminUsersService);
    listUser(request: Request, data: ListUserDto): Promise<{
        list_user: {
            user_id: number;
            login: string;
            access_lvl: number;
            email: string;
            display_name: string;
            name: string;
            fathername: string;
            phone: string;
        }[];
        pagination: PaginationI;
    }>;
    createUserByAdmin(request: Request, data: CreateUserByAdminDto): Promise<{
        user: User;
        user_info: UserInfo;
    }>;
    updateUserByAdmin(request: Request, data: UpdateUserByAdminDto): Promise<{
        is_ok: boolean;
        message: string;
    }>;
    addUserTag(request: Request, data: UserTagDto): Promise<string>;
    delUserTag(request: Request, data: UserTagDto): Promise<string>;
}
