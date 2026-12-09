import { InvalidTokenError, InactiveTokenError, ExpiredTokenError } from "@/application/errors/auth-errors.js";
import type { TokenVerifier } from "@/application/ports/out/token-verifier-repository.js";
import jwt from "jsonwebtoken"


export class JwtTokenVerifierAdapter implements TokenVerifier {
    constructor(secretKey = process.env.JWT_SECRET) {
        // Verifica se a chave foi recebida 
        if (!secretKey) {
            throw new Error("JWT_SECRET is not defined in the environment variables.")
        }
        this.secretKey = secretKey
    }

    private readonly secretKey: string;

    async verifyToken(token: string): Promise<unknown> {

        try {
            const decodedToken = jwt.verify(token, this.secretKey);
            return decodedToken            
        } catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                // Token expirado
                throw new ExpiredTokenError({
                    code: "EXPIRED_TOKEN",
                    field: "token",// Campo relacionado
                    message: "Token está expirado" //Descricao da violacao
                }, "Impossível validar token")
            }

            if (error instanceof jwt.NotBeforeError) {
                // Token ainda não está ativo
                throw new InactiveTokenError({
                    code: "INACTIVE_TOKEN",
                    field: "token",// Campo relacionado
                    message: "Token não está ativo" //Descricao da violacao
                }, "Impossível validar token")
            }

            if (error instanceof jwt.JsonWebTokenError) {
                throw new InvalidTokenError({
                    code: "INVALID_TOKEN",
                    field: "token",// Campo relacionado
                    message: "Token inválido" //Descricao da violacao
                }, "Impossível validar token"
                )
            };
            
            throw error;
        }

    }

}