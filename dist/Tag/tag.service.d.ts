import { Repository } from 'typeorm';
import { CreateTagDto, ListTagDto, UpdateTagDto } from './Dto/tag.dto';
import { Tag } from 'src/Tag/Entity/tag.entity';
import { User } from 'src/User/Entity/user.entity';
import { UserInfo } from 'src/User/Entity/user_info.entity';
export declare class TagService {
    private tagRepository;
    private userRepository;
    private userInfoRepository;
    constructor(tagRepository: Repository<Tag>, userRepository: Repository<User>, userInfoRepository: Repository<UserInfo>);
    listTag(param: ListTagDto): Promise<{
        tag_id: number;
        tag_name: string;
        user_id: number;
        created_at: string;
        updated_at: string;
    }[]>;
    createTag(param: CreateTagDto, req: any): Promise<string>;
    updateTag(param: UpdateTagDto, req: any): Promise<{
        is_ok: boolean;
        message: string;
    }>;
}
