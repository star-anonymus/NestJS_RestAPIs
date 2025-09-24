import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    login(dto: LoginDto): {
        success: boolean;
        message: string;
    };
    getVersion(): {
        version: string;
        name: string;
    };
}
