import { IsInt, IsString, Min, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(2)
  fullName: string;

  @IsInt()
  @Min(1)
  age: number;

  @IsString()
  @MinLength(3)
  address: string;
}
