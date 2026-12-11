import type { TokenGenerator } from "@/application/ports/out/token-generator-repository.js"
import type { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js"
import jwt, { type SignOptions } from "jsonwebtoken"
import "dotenv/config";

export class JwtTokenGeneratorAdapter implements TokenGenerator {

    private readonly jwtConfig: SignOptions = {
        expiresIn: "1h",
        algorithm: "HS256"
    }

    constructor(secretKey = process.env.JWT_SECRET) {
        // Verifica se a chave foi recebida 
        if (!secretKey) {
            throw new Error("JWT_SECRET is not defined in the environment variables.")
        }
        this.secretKey = secretKey
    }

    // Garante que a propriedade só receberá uma string depois da validação.
    private readonly secretKey: string;

    async generateToken(id: number, login: string, perfil: PerfilDeUsuario): Promise<string> {
        const payLoad = {
            sub: id,
            login: login,
            perfil: perfil
        };
        const token =  jwt.sign(payLoad, this.secretKey, this.jwtConfig);

        return token;
    }
}