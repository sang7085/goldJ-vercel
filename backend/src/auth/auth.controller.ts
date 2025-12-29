// auth.controller.ts

import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  Req,
  Res,
  UseGuards,
  Redirect,
  BadRequestException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { CreateUserDto } from '../user/dto/create-user.dto'; // User 모듈 DTO 참조
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { FindIdDto } from './dto/find-id.dto';
import { FindPwdDto } from './dto/find-pwd.dto';
import { Response } from 'express';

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

  /**
   * 카카오 소셜 로그인 시작
   */
  @Get('kakao')
  @UseGuards(AuthGuard('kakao'))
  @ApiOperation({ summary: '카카오 소셜 로그인' })
  async kakaoAuth() {
    // 환경 변수가 설정되지 않은 경우 에러 처리
    if (!process.env.KAKAO_CLIENT_ID || !process.env.KAKAO_CALLBACK_URL) {
      throw new BadRequestException('카카오 소셜 로그인이 설정되지 않았습니다.');
    }
    // Passport가 자동으로 카카오 인증 페이지로 리다이렉트
  }

  /**
   * 카카오 소셜 로그인 콜백
   */
  @Get('kakao/callback')
  @UseGuards(AuthGuard('kakao'))
  @ApiOperation({ summary: '카카오 소셜 로그인 콜백' })
  async kakaoAuthCallback(@Req() req, @Res() res: Response) {
    try {
      const socialUser = req.user;
      const result = await this.authService.socialLogin(socialUser);
      
      // 프론트엔드로 리다이렉트 (토큰과 사용자 정보를 쿼리 파라미터로 전달)
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      const userData = encodeURIComponent(JSON.stringify(result.user));
      const redirectUrl = `${frontendUrl}/auth/callback?token=${result.accessToken}&provider=kakao&user=${userData}`;
      
      res.redirect(redirectUrl);
    } catch (error) {
      console.error('Kakao login error:', error);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      res.redirect(`${frontendUrl}/sign-in?error=social_login_failed`);
    }
  }

  /**
   * 네이버 소셜 로그인 시작
   */
  @Get('naver')
  @UseGuards(AuthGuard('naver'))
  @ApiOperation({ summary: '네이버 소셜 로그인' })
  async naverAuth() {
    // 환경 변수가 설정되지 않은 경우 에러 처리
    if (
      !process.env.NAVER_CLIENT_ID ||
      !process.env.NAVER_CLIENT_SECRET ||
      !process.env.NAVER_CALLBACK_URL
    ) {
      throw new BadRequestException('네이버 소셜 로그인이 설정되지 않았습니다.');
    }
    // Passport가 자동으로 네이버 인증 페이지로 리다이렉트
  }

  /**
   * 네이버 소셜 로그인 콜백
   */
  @Get('naver/callback')
  @UseGuards(AuthGuard('naver'))
  @ApiOperation({ summary: '네이버 소셜 로그인 콜백' })
  async naverAuthCallback(@Req() req, @Res() res: Response) {
    try {
      const socialUser = req.user;
      const result = await this.authService.socialLogin(socialUser);
      
      // 프론트엔드로 리다이렉트 (토큰과 사용자 정보를 쿼리 파라미터로 전달)
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      const userData = encodeURIComponent(JSON.stringify(result.user));
      const redirectUrl = `${frontendUrl}/auth/callback?token=${result.accessToken}&provider=naver&user=${userData}`;
      
      res.redirect(redirectUrl);
    } catch (error) {
      console.error('Naver login error:', error);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      res.redirect(`${frontendUrl}/sign-in?error=social_login_failed`);
    }
  }
}
