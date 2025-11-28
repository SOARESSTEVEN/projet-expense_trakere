import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
  @IsEmail({}, { message: 'Email deve ser valido' })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  email!: string;

  @IsNotEmpty({ message: 'Senha e obrigatoria' })
  @MinLength(8, { message: 'Senha deve ter no minimo 8 caracteres' })
  @MaxLength(128, { message: 'Senha nao pode ultrapassar 128 caracteres' })
  @Matches(/[A-Z]/, {
    message: 'Senha deve conter pelo menos uma letra maiuscula',
  })
  @Matches(/[0-9]/, { message: 'Senha deve conter pelo menos um numero' })
  password!: string;
}
