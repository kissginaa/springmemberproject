package org.cloud.service;

import java.util.List;

import org.cloud.dto.MemberDto;
import org.cloud.mapper.MemberMapper;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor  //final 필드를 찾아서 생성자를 주입
public class MemberServiceImpl implements MemberService {

	private final MemberMapper memberMapper;
	
	@Override
	public List<MemberDto> selectMemberList() throws Exception {
		// TODO Auto-generated method stub
		return memberMapper.selectMemberList();
	}
	
	@Override
	public void insertMember(MemberDto dto) throws Exception {
		// TODO Auto-generated method stub
		memberMapper.insertMember(dto);
	}
	
	@Override
	public MemberDto selectDetail(String id) throws Exception {
		// TODO Auto-generated method stub
		return memberMapper.selectDetail(id);
	}
	
	@Override
	public void updateMember(MemberDto dto) throws Exception {
		// TODO Auto-generated method stub
		memberMapper.updateMember(dto);
	}
	
	@Override
	public void deleteMember(String id) throws Exception {
		// TODO Auto-generated method stub
		memberMapper.deleteMember(id);
	}
}
