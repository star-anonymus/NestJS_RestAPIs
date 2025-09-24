import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): {
        success: boolean;
        message: string;
    };
    version(): {
        version: string;
        name: string;
    };
}
