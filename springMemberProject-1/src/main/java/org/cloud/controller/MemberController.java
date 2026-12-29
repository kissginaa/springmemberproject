package org.cloud.controller;

import java.util.List;

import org.cloud.dto.MemberDto;
import org.cloud.service.MemberService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/member")
@RequiredArgsConstructor
public class MemberController {

	private final MemberService memberService;
	
	@GetMapping("/openMemberList.do")
	public String openMemberList(Model model) throws Exception {
		List<MemberDto> list = memberService.selectMemberList();
		model.addAttribute("list", list);
		return "member/memberList";
	}
	
	@GetMapping("/openMemberWrite.do")
	public String openMemberWrite() {
		return "member/memberWrite";
	}
	
	@PostMapping("/insertMember.do")
	public String insertMember(MemberDto member) throws Exception {
		memberService.insertMember(member);
		return "redirect:/member/openMemberList.do";
	}
	
	@GetMapping("/openMemberDetail.do")
	public String openMemberDetail(@RequestParam("id") String id, Model model) throws Exception {
		MemberDto member = memberService.selectDetail(id);
		model.addAttribute("member", member);
		return "member/memberDetail";
	}
	
	@PostMapping("/updateMember.do")
	public String updateMember(MemberDto member) throws Exception {
		memberService.updateMember(member);
		return "redirect:/member/openMemberList.do";
	}
	
	@PostMapping("/deleteMember.do")
	public String deleteMember(@RequestParam("id") String id) throws Exception {
		memberService.deleteMember(id);
		return "redirect:/member/openMemberList.do";
	}
}
