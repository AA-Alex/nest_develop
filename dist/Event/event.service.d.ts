import { Repository } from 'typeorm';
import { CreateEventDto, ListEventDto, UpdateEventDto } from './Dto/event.dto';
import { Event } from 'src/Event/Entity/event.entity';
import { User } from 'src/User/Entity/user.entity';
import { UserInfo } from 'src/User/Entity/user_info.entity';
export declare class EventService {
    private eventRepository;
    private userRepository;
    private userInfoRepository;
    constructor(eventRepository: Repository<Event>, userRepository: Repository<User>, userInfoRepository: Repository<UserInfo>);
    listEvent(param: ListEventDto): Promise<{
        event_id: number;
        event_name: string;
        user_id: number;
        created_at: string;
        updated_at: string;
    }[]>;
    createEvent(param: CreateEventDto, req: any): Promise<string>;
    updateEvent(param: UpdateEventDto, req: any): Promise<{
        is_ok: boolean;
        message: string;
    }>;
}
