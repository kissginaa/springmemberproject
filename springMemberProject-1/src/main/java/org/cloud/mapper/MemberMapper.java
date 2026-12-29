package org.cloud.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.cloud.dto.MemberDto;

@Mapper
public interface MemberMapper {

	List<MemberDto> selectMemberList() throws Exception;
	void insertMember(MemberDto dto) throws Exception;
	MemberDto selectDetail(String id) throws Exception;
	void updateMember(MemberDto dto) throws Exception;
	void deleteMember(String id) throws Exception;
}
