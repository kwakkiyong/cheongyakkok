import { IsString, MinLength } from 'class-validator';

export class GeocodeBodyDto {
  @IsString()
  @MinLength(1, { message: 'address는 비워둘 수 없습니다.' })
  address!: string;
}
