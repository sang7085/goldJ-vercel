import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from './dto/sign-in.dto';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { FindIdDto } from './dto/find-id.dto';
import { FindPwdDto } from './dto/find-pwd.dto';
import { MailService } from 'src/common/mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly mailService: MailService,
  ) {}

  /**
   * @summary 회원가입 및 자동로그인
   * @param createUserDto 에 필요한 정보를 담은 DTO
   */
  async signUp(createUserDto: CreateUserDto) {
    // UserService에게 DB 생성, 해싱, 무결성 검사 위임
    const newUser = await this.userService.create(createUserDto);

    // JWT 토큰 발급 로직 실행 (로그인 상태 부여)
    const payload = {
      userId: newUser.id,
      sub: newUser.seq,
      role: newUser.role,
    };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken, user: newUser };
  }

  /**
   * @summary 로그인 (사용자, frontend-user)
   * @param signInDto 로그인 정보 (자동 로그인 여부 포함)
   */
  async signIn(signInDto: SignInDto) {
    // UserService에게 인증 검증 위임
    // const user = await this.userService.validateUser(signInDto.id, signInDto.pwd);
    const user = await this.userService.findById(signInDto.id);

    if (!user || user.isActive === 0) {
      throw new UnauthorizedException('존재하지 않는 계정입니다.');
    }

    const pwdOk = await bcrypt.compare(signInDto.pwd, user.pwd);
    if (!pwdOk) {
      throw new UnauthorizedException(
        '아이디 또는 비밀번호가 올바르지 않습니다.',
      );
    }

    const payload = { userId: user.id, sub: user.seq, role: user.role };

    // 자동 로그인인 경우 더 긴 만료 시간의 토큰 발급
    const tokenOptions = signInDto.autoLogin
      ? { expiresIn: process.env.JWT_AUTO_LOGIN_EXPIRES_IN || '30d' } // 기본 30일
      : { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }; // 기본 1일

    const accessToken = this.jwtService.sign(payload, tokenOptions);

    return { accessToken, user: user };
  }

  /**
   * @summary 로그인 (관리자, frontend-admin)
   * @param signInDto 로그인 정보 (자동 로그인 여부 포함)
   */
  async signInAdmin(signInDto: SignInDto) {
    const user = await this.userService.findById(signInDto.id);

    if (!user || user.isActive === 0) {
      throw new UnauthorizedException('존재하지 않는 계정입니다.');
    }

    const pwdOk = await bcrypt.compare(signInDto.pwd, user.pwd);
    if (!pwdOk) {
      throw new UnauthorizedException(
        '아이디 또는 비밀번호가 올바르지 않습니다.',
      );
    }

    if (user.role !== 'ADMIN') {
      throw new UnauthorizedException(
        '권한이 없습니다. 관리자 계정으로 로그인해주세요.',
      );
    }

    const payload = { userId: user.id, sub: user.seq, role: user.role };

    // 자동 로그인인 경우 더 긴 만료 시간의 토큰 발급
    const tokenOptions = signInDto.autoLogin
      ? { expiresIn: process.env.JWT_AUTO_LOGIN_EXPIRES_IN || '30d' } // 기본 30일
      : { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }; // 기본 1일

    const accessToken = this.jwtService.sign(payload, tokenOptions);

    return { accessToken, user: user };
  }

  checkId(id: string) {
    return this.userService.checkId(id);
  }

  checkEmail(email: string) {
    return this.userService.checkEmail(email);
  }

  // 관리자 토큰 검증 로직
  async verifyAdmin(user: User) {
    if (!user.isActive) {
      throw new UnauthorizedException('비활성화된 계정입니다.');
    }
    if (user.role !== 'ADMIN') {
      throw new UnauthorizedException('관리자 권한이 없습니다.');
    }
    return { valid: true, user };
  }

  /**
   * @summary 아이디 찾기
   * @description 이름, 휴대폰, 이메일로 활성 사용자를 찾고 아이디 반환
   */
  async findId(findIdDto: FindIdDto) {
    const user = await this.userService.findId(
      findIdDto.name,
      findIdDto.hp,
      findIdDto.email,
    );

    if (!user) {
      throw new NotFoundException('일치하는 회원 정보를 찾을 수 없습니다.');
    }

    return { id: user.id };
  }

  /**
   * @summary 비밀번호 찾기
   * @description 아이디, 이름, 휴대폰, 이메일로 활성 사용자를 찾고 임시 비밀번호 발급 후 메일 발송
   */
  async findPwd(findPwdDto: FindPwdDto) {
    const user = await this.userService.findPwd(
      findPwdDto.id,
      findPwdDto.name,
      findPwdDto.hp,
      findPwdDto.email,
    );

    if (!user) {
      throw new NotFoundException('일치하는 회원 정보를 찾을 수 없습니다.');
    }

    // 임시 비밀번호 생성 (영문/숫자 10자리)
    const tempPassword = this.generateTempPassword(10);

    // 비밀번호 업데이트 (user.service의 update가 내부에서 해싱 처리)
    await this.userService.update(user.seq, { pwd: tempPassword });

    // 임시 비밀번호 메일 발송
    await this.mailService.sendPwdResetEmail(user.email, tempPassword);

    return { message: '임시 비밀번호를 이메일로 발송했습니다.' };
  }

  private generateTempPassword(length: number): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }
}
