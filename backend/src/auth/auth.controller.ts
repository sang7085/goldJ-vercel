// auth.controller.ts

import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { CreateUserDto } from '../user/dto/create-user.dto'; // User 모듈 DTO 참조
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { FindIdDto } from './dto/find-id.dto';
import { FindPwdDto } from './dto/find-pwd.dto';

@ApiTags('Auth & Enrollment')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  @ApiOperation({
    summary: '회원가입',
    description: '사용자 등록 & 로그인 처리(JWT 발급)',
  })
  async signUp(@Body() createUserDto: CreateUserDto) {
    return this.authService.signUp(createUserDto);
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: '로그인(사용자)',
    description: 'id/pwd로 인증 후, JWT토큰 발급',
  })
  async signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  @Post('sign-in/admin')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: '로그인(관리자)',
    description: 'id/pwd로 인증 후, JWT토큰 발급',
  })
  async signInAdmin(@Body() signInDto: SignInDto) {
    return this.authService.signInAdmin(signInDto);
  }

  @Post('check/id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '아이디 중복 체크' })
  checkId(@Body('id') id: string) {
    // authService가 userService를 호출하여 중복 체크 로직 수행
    return this.authService.checkId(id);
  }

  @Post('check/email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '이메일 중복 체크' })
  checkEmail(@Body('email') email: string) {
    return this.authService.checkEmail(email);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('verify/admin')
  @ApiOperation({
    summary: '관리자 토큰 검증',
    description: '토큰 유효성 및 관리자 권한 확인',
  })
  verifyAdmin(@Req() req) {
    return this.authService.verifyAdmin(req.user);
  }

  @Post('find/id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '아이디 찾기' })
  findId(@Body() findIdDto: FindIdDto) {
    return this.authService.findId(findIdDto);
  }

  @Post('find/pwd')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '비밀번호 찾기' })
  findPwd(@Body() findPwdDto: FindPwdDto) {
    return this.authService.findPwd(findPwdDto);
  }
}
