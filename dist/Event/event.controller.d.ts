import { EventService } from './event.service';
import { CreateEventDto, ListEventDto, UpdateEventDto } from './Dto/event.dto';
export declare class EventController {
    private readonly eventService;
    constructor(eventService: EventService);
    register(request: Request, data: ListEventDto): Promise<{
        event_id: number;
        event_name: string;
        user_id: number;
        created_at: string;
        updated_at: string;
    }[]>;
    createEvent(request: Request, data: CreateEventDto): Promise<string>;
    updateUserByAdmin(request: Request, data: UpdateEventDto): Promise<{
        is_ok: boolean;
        message: string;
    }>;
}
