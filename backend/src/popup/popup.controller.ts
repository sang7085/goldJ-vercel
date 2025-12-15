import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseInterceptors,
  UploadedFiles,
  ParseIntPipe,
} from '@nestjs/common';
import { PopupService } from './popup.service';
import { CreatePopupDto } from './dto/create-popup.dto';
import { UpdatePopupDto } from './dto/update-popup.dto';
import { FilterPopupDto } from './dto/filter-popup.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
} from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@ApiTags('Popup')
@Controller('popup')
export class PopupController {
  constructor(private readonly popupService: PopupService) {}

  @Post()
  @ApiOperation({ summary: '팝업 생성' })
  @ApiConsumes('multipart/form-data')
  @ResponseMessage('팝업이 성공적으로 생성되었습니다.')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'imgPc', maxCount: 1 },
      { name: 'imgMo', maxCount: 1 },
    ]),
  )
  create(
    @Body() createPopupDto: CreatePopupDto,
    @UploadedFiles()
    files: { imgPc?: Express.Multer.File[]; imgMo?: Express.Multer.File[] },
  ) {
    return this.popupService.create(createPopupDto, files || {});
  }

  @Get()
  @ApiOperation({ summary: '팝업 목록 조회' })
  @ResponseMessage('팝업 목록을 성공적으로 조회했습니다.')
  findAll(@Query() filterDto: FilterPopupDto) {
    return this.popupService.findAll(filterDto);
  }

  @Get(':seq')
  @ApiOperation({ summary: '팝업 상세 조회' })
  @ResponseMessage('팝업 상세 정보를 성공적으로 조회했습니다.')
  findOne(@Param('seq', ParseIntPipe) seq: number) {
    return this.popupService.findOne(seq);
  }

  @Patch(':seq')
  @ApiOperation({ summary: '팝업 수정' })
  @ApiConsumes('multipart/form-data')
  @ResponseMessage('팝업이 성공적으로 수정되었습니다.')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'imgPc', maxCount: 1 },
      { name: 'imgMo', maxCount: 1 },
    ]),
  )
  update(
    @Param('seq', ParseIntPipe) seq: number,
    @Body() updatePopupDto: UpdatePopupDto,
    @UploadedFiles()
    files: { imgPc?: Express.Multer.File[]; imgMo?: Express.Multer.File[] },
  ) {
    // console.log("updatePopupDto", updatePopupDto);
    // console.log("files", files);
    return this.popupService.update(seq, updatePopupDto, files || {});
  }

  @Delete(':seq')
  @ApiOperation({ summary: '팝업 삭제 (Soft Delete)' })
  @ResponseMessage('팝업이 성공적으로 삭제되었습니다.')
  remove(@Param('seq', ParseIntPipe) seq: number) {
    return this.popupService.remove(seq);
  }
}
