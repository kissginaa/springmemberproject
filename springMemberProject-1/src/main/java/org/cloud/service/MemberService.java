package org.cloud.service;

import java.util.List;

import org.cloud.dto.MemberDto;

public interface MemberService {

	List<MemberDto> selectMemberList() throws Exception;
	void insertMember(MemberDto dto) throws Exception;
	MemberDto selectDetail(String id) throws Exception;
	void updateMember(MemberDto dto) throws Exception;
	void deleteMember(String id) throws Exception;
}
