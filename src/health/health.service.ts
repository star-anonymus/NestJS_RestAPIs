import { Injectable } from '@nestjs/common';
import * as os from 'os';
@Injectable()
export class HealthService 
{
    getHealth(): string
    {
        const platform = os.platform();
        
        if(platform === 'win32')
        {
            return 'Window Is Active ';
        }
        else
        {
            return 'Windows is Not Active';
        }

    }

}
