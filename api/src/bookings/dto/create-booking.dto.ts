import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  IsPositive,
} from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @IsPositive()
  spaceId: number;

  @IsDateString()
  date: string;

  @IsString()
  @IsNotEmpty()
  startTime: string;

  @IsString()
  @IsNotEmpty()
  endTime: string;
}
