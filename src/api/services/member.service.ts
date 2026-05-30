import memberRepository from '../repositories/member.repository';

class MemberService {
    async getAllMembers() {
        return await memberRepository.findAllWithBorrowCount();
    }
}

export default new MemberService();