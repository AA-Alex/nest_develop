import { Repository } from 'typeorm';
import { User } from 'src/User/Entity/user.entity';
import { UserInfo } from 'src/User/Entity/user_info.entity';
import { UserTagDto, CreateUserByAdminDto, ListUserDto, UpdateUserByAdminDto } from './Dto/admin-user.dto';
import { UserTag } from 'src/User/Entity/user_tag.entity';
import { PaginationI } from 'src/main';
export declare class AdminUsersService {
    private userRepository;
    private userInfoRepository;
    private userTagRepository;
    constructor(userRepository: Repository<User>, userInfoRepository: Repository<UserInfo>, userTagRepository: Repository<UserTag>);
    private createNewToken;
    listUser(param: ListUserDto): Promise<{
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
    createUser(param: CreateUserByAdminDto): Promise<{
        user: User;
        user_info: UserInfo;
    }>;
    updateUserInfo(param: UpdateUserByAdminDto): Promise<{
        is_ok: boolean;
        message: string;
    }>;
    addUserTag(param: UserTagDto): Promise<string>;
    delUserTag(param: UserTagDto): Promise<string>;
}
