import { Injectable } from '@nestjs/common';

import * as os from 'os';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  login(dto: LoginDto) {
    const windowsUser = os.userInfo().username; 

    if (dto.username === "Shehryar") {
      return { success: true, message: 'Login successful' };
    }
    return { success: false, message: 'Invalid username' };
  }

  getVersion() {
    return { version: '1.0.0', name: 'Windows NestJS Backend API' };
  }
}
