import { Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { UsersRepository } from './users.repository';
import { AuthCredentialDto } from './dto/auth-credential.dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt/jwt.interface';

@Injectable()
export class AuthService {
  constructor(
    // @InjectRepository(Task) private tasksRepository: TasksRepository,
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(authCredential: AuthCredentialDto): Promise<void> {
    return await this.usersRepository.createUser(authCredential);
  }

  async signIn(
    authCredential: AuthCredentialDto,
  ): Promise<{ accessToken: string }> {
    const { username, password } = authCredential;
    const user = await this.usersRepository.findOne({ where: { username } });
    if (user && (await bcrypt.compare(password, user.password))) {
      const payload: JwtPayload = { username };
      const accessToken = this.jwtService.sign(payload);
      return { accessToken };
    } else {
      throw new UnauthorizedException('Invalid credentials');
    }
  }
}
