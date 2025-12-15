import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  Query,
  Patch,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { FilterUserDto } from './dto/filter-user.dto';
import { PaginatedResponse } from 'src/common/dto/frontend-user-response.dto';
import { User } from '@prisma/client';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: '회원 리스트 조회' })
  // @UseGuards(AdminGuard)
  async findAll(
    @Query() filterUserDto: FilterUserDto,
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
    return this.userService.findAll(filterUserDto);
  }

  @Get(':seq')
  @ApiOperation({
    summary: '회원 상세 조회',
    description: '마이페이지 등 특정 회원 정보 조회',
  })
  // 본인 또는 관리자만 조회 가능하도록 Guard 필요
  findOne(@Param('seq', ParseIntPipe) seq: number) {
    return this.userService.findOne(seq);
  }

  @Put(':seq')
  @ApiOperation({ summary: '회원 수정' })
  // 본인 또는 관리자만 조회 가능하도록 Guard 필요
  update(
    @Param('seq', ParseIntPipe) seq: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(seq, updateUserDto);
  }

  @Patch(':seq')
  @ApiOperation({ summary: '회원 탈퇴(논리적 삭제) 처리' })
  // 본인 또는 관리자만 수정 가능하도록 Guard 필요
  remove(@Param('seq', ParseIntPipe) seq: number) {
    return this.userService.remove(seq);
  }
}
