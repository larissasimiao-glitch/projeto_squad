import { User } from '../models/User';
import { hash, compare } from 'bcrypt';
import { sign } from 'jsonwebtoken';

export class AuthService {
    private users: User[] = []; // Simulação de um banco de dados em memória

    async register(name: string, email: string, password: string): Promise<User> {
        const hashedPassword = await hash(password, 10);
        const newUser: User = { id: this.users.length + 1, name, email, password: hashedPassword };
        this.users.push(newUser);
        return newUser;
    }

    async login(email: string, password: string): Promise<string | null> {
        const user = this.users.find(user => user.email === email);
        if (user && await compare(password, user.password)) {
            const token = sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'default_secret', { expiresIn: '1h' });
            return token;
        }
        return null;
    }

    async logout(): Promise<void> {
        // Implementar lógica de logout, se necessário
    }
}