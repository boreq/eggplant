import Cookies from 'js-cookie';

const tokenCookieName = 'auth-token';

export class AuthService {

    storeToken(token: string): void {
        // Without expires this is a session cookie. When Eggplant is installed with the "Install" button in Chrome on
        // Android it becomes a separate Android app (a PWA) and Chrome drops session cookies whenever Android kills
        // that app, logging the user out.
        Cookies.set(tokenCookieName, token, {
            expires: 365,
            sameSite: 'strict',
            secure: location.protocol === 'https:',
        });
    }

    clearToken(): void {
        Cookies.remove(tokenCookieName);
    }

    getToken(): string {
        return Cookies.get(tokenCookieName);
    }

}
