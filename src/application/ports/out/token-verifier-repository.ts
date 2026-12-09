export interface TokenVerifier{
    verifyToken(token: string): Promise<unknown> // TypeScript não conhece previamente a estrutura do payload retornado pelo JWT.
};