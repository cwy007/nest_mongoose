import { IsNotEmpty, IsNumber, IsString, Length } from "class-validator";

export class CreateDogDto {
  @IsNotEmpty()
  @IsString()
  @Length(2, 20)
  name: string;

  @IsNotEmpty()
  @IsNumber()
  age: number;

  tags: string[];
}
