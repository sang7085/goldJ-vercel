import { CreateSubmissionDto } from './create-submission.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateSubmissionDto extends CreateSubmissionDto {
  @IsNotEmpty()
  @IsString()
  seq: string;
}
