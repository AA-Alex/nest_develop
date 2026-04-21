import { CreateWorkShiftDTO } from './Dto/work_shift.dto';
import { WorkShiftService } from './work_shift.service';
export declare class WorkShiftController {
    private readonly workShiftService;
    constructor(workShiftService: WorkShiftService);
    createWorkShift(request: Request, data: CreateWorkShiftDTO): Promise<string>;
}
