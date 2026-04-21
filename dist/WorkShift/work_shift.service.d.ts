import { Repository } from 'typeorm';
import { CreateWorkShiftDTO } from './Dto/work_shift.dto';
import { User } from 'src/User/Entity/user.entity';
import { WorkShift } from './Entity/work_shift.ts.entity';
import { WorkShiftUser } from './Entity/work_shift_user.entity';
export declare class WorkShiftService {
    private workShiftRepository;
    private workShiftRepositoryUser;
    private userRepository;
    constructor(workShiftRepository: Repository<WorkShift>, workShiftRepositoryUser: Repository<WorkShiftUser>, userRepository: Repository<User>);
    createWorkShift(param: CreateWorkShiftDTO, req: any): Promise<string>;
}
