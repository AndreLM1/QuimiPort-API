import type { UserRepository } from "@/application/ports/out/user-repository.js"
import type { InputRegistrarUsuarioDto } from "@/application/dtos/registrar-usuario.dto.js"
import { Usuario } from "@/domain/entities/usuario.js"
import { PermissionForbiddenError, SystemErrors } from "@/application/errors/system-errors.js"
import { ResourceNotFoundError } from "@/application/errors/resource-not-found.error.js";
import type { PasswordHasher } from "@/application/ports/out/password-hasher-repository.js";
import { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";

export class RegistrarUsuarioUseCase {
    constructor(private readonly userRepository: UserRepository, private readonly passwordHasher: PasswordHasher) { }

    async execute(input: InputRegistrarUsuarioDto): Promise<Usuario> {

        //========== Validação do perfil do solicitante ===============================
        const solicitante = await this.userRepository.findById(input.idSolicitante)

        if (!solicitante) {
            throw new ResourceNotFoundError({
                code: "USUARIO_NAO_ENCONTRADO",
                field: "id",
                message: `Usuário  com ID ${input.idSolicitante} não encontrado`
            }, "ResourceNotFoundError");
        }
        if (input.perfil === PerfilDeUsuario.DESPACHANTE) {
            if (solicitante.perfil === PerfilDeUsuario.DESPACHANTE) {
                throw new PermissionForbiddenError(
                    {
                        code: "USUARIO_SEM_PERMISSAO",
                        field: "perfil",
                        message: "Somente adminstradores ou operadores podem registrar despachantes"
                    }, "Não foi possível registrar o usuário"
                );
            }
        } else {
            if (solicitante.perfil !== PerfilDeUsuario.ADMINISTRADOR) {
                throw new PermissionForbiddenError(
                    {
                        code: "USUARIO_SEM_PERMISSAO",
                        field: "perfil",
                        message: "Somente adminstradores podem registrar usuarios"
                    }, "Não foi possível registrar o usuário"
                );
            }
        }



        // ==============================================================================
        //========== Validação se o Email e o Login já existem no sistema ===============

        const emailRegistered = await this.userRepository.findByEmail(input.email);
        const loginRegistered = await this.userRepository.findByLogin(input.login);

        if (emailRegistered) {
            throw new SystemErrors(
                {
                    code: "EMAIL_JA_REGISTRADO",
                    field: "email",
                    message: "Email já cadastrado"
                }, "Não foi possível registrar o usuário"
            );
        }

        if (loginRegistered) {
            throw new SystemErrors(
                {
                    code: "LOGIN_JA_REGISTRADO",
                    field: "login",
                    message: "Login já existe"
                }, "Não foi possível registrar o usuário"
            );
        }
        // ==============================================================================
        // =========================== Instanciando o usuario ===========================

        const senhaHash = await this.passwordHasher.hash(input.senha);
        const user = new Usuario(
            input.nome,
            input.email,
            input.login,
            senhaHash,
            input.perfil
        )
        // ==============================================================================
        // ============================== Persistindo Usuário ============================

        const persistirUser = await this.userRepository.registrar(user)
        return persistirUser
    }
}