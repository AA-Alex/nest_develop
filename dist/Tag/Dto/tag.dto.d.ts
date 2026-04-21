export declare class ListTagDto {
    tag_name: string;
    user_id: number;
    page: number;
    limit_page: number;
}
export declare class CreateTagDto {
    tag_name: string;
    curr_user?: number;
}
export declare class UpdateTagDto {
    tag_id: number;
    tag_name: string;
    curr_user?: number;
}
