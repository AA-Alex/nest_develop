export declare enum AccessLevelT {
    root = 100,
    admin = 90,
    boss = 50,
    brigadier = 40,
    noob = 0,
    registered = 1,
    banned = -1
}
export declare class UserDto {
    id?: number;
    login?: string;
    email?: string;
    pswd?: string;
    token?: string;
    access_lvl?: number;
}
export declare class UserCreateDto {
    login: string;
    email?: string;
    pswd: string;
}
export declare class RecreateUserTokenDto {
    user_id: number;
}
export declare class updateUserPasswordDto {
    is_ok: boolean;
    pswd: string;
    curr_user?: number;
}
