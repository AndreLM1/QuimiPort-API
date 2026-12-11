import { describe, it, expect } from "@jest/globals";
import { JwtTokenGeneratorAdapter } from "@/adapters/out/security/jwt-token-generator.adapter.js"
import { JwtTokenVerifierAdapter } from "@/adapters/out/security/jwt-token-verifier.adapter.js"
import { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";


describe("Token Validation", () => {
    it("Deverá gerar um Token", async () => {
        const gerarToken = await new JwtTokenGeneratorAdapter().generateToken(
            1,
            "token.test",
            PerfilDeUsuario.ADMINISTRADOR
        );
        expect(gerarToken).toEqual(expect.any(String));
        expect(gerarToken.split(".")).toHaveLength(3);
    });

    it("Deverá verificar o token", async () => {
        const gerarToken = await new JwtTokenGeneratorAdapter().generateToken(
            1,
            "token.test",
            PerfilDeUsuario.ADMINISTRADOR
        );

        const verificarToken = await new JwtTokenVerifierAdapter().verifyToken(gerarToken)
        console.log(verificarToken)

        expect(verificarToken).toMatchObject({
            sub: 1,
            login: "token.test",
            perfil: PerfilDeUsuario.ADMINISTRADOR
        });
    });
})