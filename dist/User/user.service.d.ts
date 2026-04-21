import { Repository } from 'typeorm';
import { User } from './Entity/user.entity';
import { updateUserPasswordDto, UserCreateDto } from './Dto/user.dto';
import { UserInfo } from './Entity/user_info.entity';
import { UpdateUserInfoDto } from './Dto/user_info.dto';
export declare const secret = "ls\u0424\u043C\u044A\\dk*&^\u0441\u0447\u043C\u0438\u0441\u043C\u0447&*Tjh;(*jkjlo]\u043E\u0440\u043E\u0440\u0438\u0432\u0430fJHjhs";
export declare class UsersService {
    private userRepository;
    private userInfoRepository;
    constructor(userRepository: Repository<User>, userInfoRepository: Repository<UserInfo>);
    private createNewToken;
    createRootUser(): Promise<string>;
    register(param: UserCreateDto): Promise<{
        token: string;
    }>;
    updateUserInfo(param: UpdateUserInfoDto, req: any): Promise<{
        is_ok: boolean;
        message: string;
    }>;
    updateUserPassword(param: updateUserPasswordDto, req: any): Promise<{
        is_ok: boolean;
        message: string;
        token: string;
    }>;
    recreateUserToken(idUser: number): Promise<boolean>;
    logIn(data: {
        login: string;
        pswd: string;
    }): Promise<{
        token: string;
    }>;
    getSelfInfo(data: {
        curr_user?: number;
    }): Promise<{
        user: User;
        user_info: UserInfo;
    }>;
}
