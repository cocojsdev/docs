import { service, autowired, LocalStorage } from '@cocojs/mvc';
import LoginApi from '@/api/login-api';

@service()
class LoginService {
    @autowired()
    loginApi: LoginApi;

    @autowired()
    localStorage: LocalStorage;

    async login() {
        try {
            const token = await this.loginApi.login();
            this.localStorage.setItem('token', token);
            return true;
        } catch (e) {
            return false;
        }
    }
}

export default LoginService;
