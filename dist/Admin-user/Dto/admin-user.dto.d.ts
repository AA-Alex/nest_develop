export declare class ListUserDto {
    login: string;
    email: string;
    surname: string;
    display_name: string;
    name: string;
    phone: string;
    fathername: string;
    user_id: number;
    page: number;
    limit_page: number;
}
export declare class CreateUserByAdminDto {
    login: string;
    pswd: string;
    name: string;
    surname: string;
}
export declare class UpdateUserByAdminDto {
    user_id: number;
    login: string;
    pswd: string;
    name: string;
    surname: string;
    fathername: string;
    email: string;
    phone: string;
    access_lvl: number;
    display_name: string;
}
export declare class UserTagDto {
    user_id: number;
    tag_id: number;
}
