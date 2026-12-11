import type { AutenticarUsuarioRequestDto } from "@/application/dtos/autenticar-usuario-request.dto.js";
import type { UserRepository } from "@/application/ports/out/user-repository.js";
import type { TokenGenerator } from "@/application/ports/out/token-generator-repository.js";
import type { PasswordHasher } from "@/application/ports/out/password-hasher-repository.js";
import type { AutenticarUsuarioResponseDto } from "@/application/dtos/autenticar-usuario-response.dto.js";
import { InvalidCredentialsErrors } from "@/application/errors/invalid-credentials.errors.js"

export class AutenticarUsuarioUseCase {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly tokenGenerator: TokenGenerator,
        private readonly passwordHasher: PasswordHasher
    ) { }

    async execute(input: AutenticarUsuarioRequestDto): Promise<AutenticarUsuarioResponseDto> {
        // Procura login
        const userFind = await this.userRepository.findByLogin(input.login);

        // Se não encontrar o login
        if (!userFind) {
            throw new InvalidCredentialsErrors({
                code: "CREDENCIAIS_INVALIDA",
                field: "id",
                message: `Login ${input.login} não encontrado`
            }, "InvalidCredentialsErrors");
        };

        if (userFind?.id === undefined) {
            throw new Error("Usuário não possui identificador.");
        }

        // Compara a senha da requisição com a que está no banco de dados.
        const passwordCompare = await this.passwordHasher.comparar(input.senha, userFind.senha);

        if (!passwordCompare) {
            throw new InvalidCredentialsErrors({
                code: "CREDENCIAIS_INVALIDA",
                field: "senha",
                message: `Senha errada`
            }, "InvalidCredentialsErrors")
        }

        // Gerar token
        const userToken = await this.tokenGenerator.generateToken(Number(userFind.id), userFind.login, userFind.perfil)


        const userAuth: AutenticarUsuarioResponseDto = {
            id: Number(userFind.id),
            nome: userFind.nome,
            login: userFind.login,
            perfil: userFind.perfil,
            token: userToken,

        }

        return userAuth
    }
}