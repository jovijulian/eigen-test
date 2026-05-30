import { Request, Response } from 'express';
import memberService from '../services/member.service';
import { success, error } from '../../utils/response';

class MemberController {
    async getAll(req: Request, res: Response) {
        try {
            const data = await memberService.getAllMembers();
            return success(res, 200, data, 'Members retrieved successfully');
        } catch (err: any) {
            return error(res, err.statusCode || 500, err);
        }
    }
}

export default new MemberController();