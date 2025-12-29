import { Injectable, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Role, User, Prisma } from '@prisma/client';
import { FilterUserDto } from './dto/filter-user.dto';
import { PaginatedResponse } from 'src/common/dto/frontend-user-response.dto';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * @summary 회원가입 비즈니스 로직
   * @description 사용자를 생성하고 데이터베이스에 저장
   * @param createUserDto 회원가입에 필요한 정보를 담은 DTO
   */
  async create(createUserDto: CreateUserDto) {
    const { id, pwd, email } = createUserDto;

    // 최종 데이터 무결성 체크 (Race Condition 방지) (id, email)
    const existingUserById = await this.prisma.user.findUnique({
      where: { id },
    });
    if (existingUserById) {
      throw new ConflictException('이미 존재하는 아이디입니다.');
    }
    const existingUserByEmail = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUserByEmail) {
      throw new ConflictException('이미 존재하는 이메일입니다.');
    }

    // 소셜 로그인 사용자가 아닌 경우 비밀번호 필수
    if (!createUserDto.provider && !pwd) {
      throw new ConflictException('비밀번호를 입력해주세요.');
    }

    const hashedPassword = pwd ? await bcrypt.hash(pwd, 10) : null;

    const newUser = await this.prisma.user.create({
      data: {
        ...createUserDto,
        pwd: hashedPassword,
        hp: createUserDto.hp || null, // hp가 없으면 null로 명시적 설정
        role: Role.USER,
      },
    });

    // 비밀번호 제외, 사용자 객체 반환!
    const { pwd: password, ...userData } = newUser;

    return userData;
  }

  /**
   * @summary 로그인
   * @description 사용자 인증 검증 로직
   * @param id 아이디
   * @param pwd 비밀번호
   */
  async validateUser(id: string, pwd: string): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (user && (await bcrypt.compare(pwd, user.pwd))) {
      // 비밀번호 해시값 비교 성공 시
      // 비밀번호 필드를 제외하고 사용자 정보 반환
      const { pwd, ...result } = user;
      return result;
    }
    return null;
  }

  /**
   * @summary frontend-user 아이디 찾기
   * @description 이름, 휴대폰, 이메일로 활성 사용자 조회
   */
  async findId(name: string, hp: string, email: string) {
    return this.prisma.user.findFirst({
      where: {
        name,
        hp,
        email,
        isActive: 1,
      },
    });
  }

  /**
   * @summary frontend-user 비밀번호호 찾기
   * @description 아이디, 이름, 휴대폰, 이메일로 활성 사용자 조회
   */
  async findPwd(id: string, name: string, hp: string, email: string) {
    return this.prisma.user.findFirst({
      where: {
        id,
        name,
        hp,
        email,
        isActive: 1,
      },
    });
  }

  /**
   * @summary 아이디 중복 체크 비즈니스 로직
   * @param id 아이디
   */
  async checkId(id: string): Promise<{ available: boolean }> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    return { available: !user };
  }

  /**
   * @summary 이메일 중복 체크 비즈니스 로직
   * @param email 이메일
   */
  async checkEmail(email: string): Promise<{ available: boolean }> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    return { available: !user };
  }

  /**
   * @summary 회원 리스트 조회 비즈니스 로직
   */
  async findAll(
    filterUserDto: FilterUserDto,
  ): Promise<
    PaginatedResponse<
      Pick<
        User,
        | 'seq'
        | 'id'
        | 'name'
        | 'email'
        | 'hp'
        | 'role'
        | 'isActive'
        | 'createdAt'
        | 'updatedAt'
      >
    >
  > {
    const { search, page, itemsPerPage, pagingLimit, role } = filterUserDto;

    const where: any = {
      role: role,
    };

    if (search) {
      where.OR = [
        { id: { contains: search, mode: 'insensitive' } },
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const currentPage = page ?? 1;
    const currentItemsPerPage = itemsPerPage ?? 10;
    const currentPagingLimit = pagingLimit ?? 10;
    const skip = (currentPage - 1) * currentItemsPerPage;

    const [items, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        take: currentItemsPerPage,
        skip,
        orderBy: { seq: 'desc' },
        select: {
          seq: true,
          id: true,
          name: true,
          email: true,
          hp: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      items,
      pagination: {
        page: currentPage,
        total,
        itemsPerPage: currentItemsPerPage,
        pagingLimit: currentPagingLimit,
      },
    };
  }

  /**
   * @summary 회원 상세 조회 비즈니스 로직
   * @description 마이페이지
   * @param seq 회원 시퀀스
   */
  findOne(seq: number) {
    return this.prisma.user.findUnique({
      where: { seq },
      select: {
        seq: true,
        id: true,
        name: true,
        email: true,
        hp: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  /**
   * @summary 회원 수정 비즈니스 로직
   * @param seq 회원 시퀀스
   * @param updateUserDto 회원 수정에 필요한 정보를 담은 DTO
   */
  async update(seq: number, updateUserDto: UpdateUserDto) {
    if (updateUserDto.pwd) {
      updateUserDto.pwd = await bcrypt.hash(updateUserDto.pwd, 10);
    }
    if (updateUserDto.isActive !== undefined) {
      updateUserDto.isActive = Number(updateUserDto.isActive);
    }
    return this.prisma.user.update({
      where: { seq },
      data: updateUserDto,
    });
  }

  /**
   * @summary 회원 탈퇴(논리적 삭제) 비즈니스 로직
   * @param seq 회원 시퀀스
   */
  async remove(seq: number) {
    return this.prisma.user.update({ where: { seq }, data: { isActive: 0 } });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  /**
   * @summary 소셜 로그인 사용자 조회
   * @param provider 소셜 로그인 제공자 ('kakao', 'naver')
   * @param providerId 소셜 로그인 제공자의 사용자 ID
   */
  async findBySocialId(provider: string, providerId: string) {
    // 복합 유니크 인덱스는 findFirst로 조회
    // Prisma Client가 nullable 필드를 인식하지 못하는 경우를 대비해
    // 타입 단언을 사용하되, Prisma.UserWhereInput으로 제한하여 타입 안전성 유지
    return this.prisma.user.findFirst({
      where: {
        provider: {
          equals: provider,
        },
        providerId: {
          equals: providerId,
        },
      } as Prisma.UserWhereInput,
    });
  }

  /**
   * @summary 이메일로 사용자 조회
   * @param email 이메일
   */
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * @summary 소셜 로그인 사용자 생성
   * @param userData 소셜 로그인 사용자 정보
   */
  async createSocialUser(userData: {
    id: string;
    name: string;
    email: string;
    hp: string | null;
    provider: string;
    providerId: string;
    pwd: string | null; // 소셜 로그인 사용자는 비밀번호 없음 (명시적으로 null 전달 필요)
  }): Promise<Omit<User, 'pwd'>> {
    const newUser = await this.prisma.user.create({
      data: {
        ...userData,
        pwd: userData.pwd, // 명시적으로 null 설정
        role: Role.USER,
      },
    });

    // 비밀번호 제외하고 반환
    const { pwd, ...userWithoutPwd } = newUser;
    return userWithoutPwd as Omit<User, 'pwd'>;
  }
}
