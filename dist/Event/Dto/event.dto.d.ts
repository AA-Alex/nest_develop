export declare class ListEventDto {
    event_name: string;
    user_id: number;
    page: number;
    limit_page: number;
}
export declare class CreateEventDto {
    event_name: string;
    comment?: string;
    curr_user?: number;
}
export declare class UpdateEventDto {
    event_id: number;
    event_name: string;
    curr_user?: number;
}
