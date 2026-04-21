import { TagService } from './tag.service';
import { CreateTagDto, ListTagDto, UpdateTagDto } from './Dto/tag.dto';
export declare class TagController {
    private readonly tagService;
    constructor(tagService: TagService);
    register(request: Request, data: ListTagDto): Promise<{
        tag_id: number;
        tag_name: string;
        user_id: number;
        created_at: string;
        updated_at: string;
    }[]>;
    createTag(request: Request, data: CreateTagDto): Promise<string>;
    updateUserByAdmin(request: Request, data: UpdateTagDto): Promise<{
        is_ok: boolean;
        message: string;
    }>;
}
