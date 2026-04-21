export declare class WorkShiftDTO {
    id: number;
    comment?: string;
    user_id: number;
    event_id: number;
    call_date_start: string;
    call_date_end?: string;
    created_at?: string;
    updated_at?: string;
    list_user_id: number[];
}
export declare class CreateWorkShiftDTO {
    comment?: string;
    user_id?: number;
    event_id: number;
    call_date_start: string;
    call_date_end?: string;
    list_user_id: number[];
}
export declare class UpdateWorkShiftDTO {
    comment?: string;
    user_id: number;
    event_id: number;
    call_date_start: string;
    call_date_end?: string;
    list_user_id?: number[];
}
