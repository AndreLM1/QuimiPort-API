import { describe, it, expect, beforeEach, jest } from "@jest/globals";
import { Usuario } from "@/domain/entities/usuario.js"
import { findByIdMock, userRepositoryMock } from "@/application/mocks/user-repository.mock.js"
import { RegistrarUsuarioUseCase } from "../usuario/registrar-usuario-use-case.js";
import { passwordHasherMock, hasher } from "@/application/mocks/password-hasher.mock.js"
import { SenhaHash } from "@/domain/object-values/senha-hash.object.value.js";
import { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";
import { PermissionForbiddenError } from "@/application/errors/system-errors.js"

describe("Validation Registrar User Use Case", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Sucesso
    it("Permitir Administrador cadastra Administrador", async () => {

        const administradorMock = new Usuario(
            "Administrador Test",
            "admin@test.com",
            "admin",
            new SenhaHash("admin123"),
            PerfilDeUsuario.ADMINISTRADOR,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(administradorMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.ADMINISTRADOR, // Enum
            idSolicitante: Number(administradorMock.id)
        }

        await expect(useCase.execute(input)).resolves.toBeInstanceOf(Usuario);
        expect(hasher).toHaveBeenCalledWith(input.senha);
        expect(userRepositoryMock.registrar).toHaveBeenCalledTimes(1);
    })

    it("Permitir Operador cadastrar Despachante", async () => {

        const operadorMock = new Usuario(
            "Administrador Test",
            "admin@test.com",
            "admin",
            new SenhaHash("admin123"),
            PerfilDeUsuario.OPERADOR,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(operadorMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.DESPACHANTE, // Enum
            idSolicitante: Number(operadorMock.id)
        }

        await expect(useCase.execute(input)).resolves.toBeInstanceOf(Usuario);
        expect(hasher).toHaveBeenCalledWith(input.senha);
        expect(userRepositoryMock.registrar).toHaveBeenCalledTimes(1);
    })

    it("Permitir Administrador cadastra Despachante", async () => {

        const administradorMock = new Usuario(
            "Administrador Test",
            "admin@test.com",
            "admin",
            new SenhaHash("admin123"),
            PerfilDeUsuario.ADMINISTRADOR,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(administradorMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.DESPACHANTE, // Enum
            idSolicitante: Number(administradorMock.id)
        }

        await expect(useCase.execute(input)).resolves.toBeInstanceOf(Usuario);
        expect(hasher).toHaveBeenCalledWith(input.senha);
        expect(userRepositoryMock.registrar).toHaveBeenCalledTimes(1);
    })

    it("Permitir Administrador cadastra Operador", async ()=>{
        const administradorMock = new Usuario(
            "Administrador Test",
            "admin@test.com",
            "admin",
            new SenhaHash("admin123"),
            PerfilDeUsuario.ADMINISTRADOR,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(administradorMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.OPERADOR, // Enum
            idSolicitante: Number(administradorMock.id)
        }

        await expect(useCase.execute(input)).resolves.toBeInstanceOf(Usuario);
        expect(hasher).toHaveBeenCalledWith(input.senha);
        expect(userRepositoryMock.registrar).toHaveBeenCalledTimes(1);
    })

    // Falha
    it("Impedir Despachante cadastrar Operador", async () => {
        const despachanteMock = new Usuario(
            "Despachante Test",
            "Despachante@test.com",
            "Despachante",
            new SenhaHash("Despachante123"),
            PerfilDeUsuario.DESPACHANTE,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(despachanteMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.OPERADOR, // Enum
            idSolicitante: Number(despachanteMock.id)
        }

        try {
            await useCase.execute(input)
        } catch (error) {
            expect(error).toBeInstanceOf(PermissionForbiddenError)

            if (error instanceof PermissionForbiddenError) {
                expect(error.message).toBe("Não foi possível registrar o usuário");
                expect(error.violations.message).toBe("Somente adminstradores podem registrar usuarios")
            }
        }

        await expect(useCase.execute(input))
            .rejects.toMatchObject({
                message: "Não foi possível registrar o usuário"
            });
    })

    it("Impedir Despachante cadastrar Administrador", async () => {
        const despachanteMock = new Usuario(
            "Despachante Test",
            "Despachante@test.com",
            "Despachante",
            new SenhaHash("Despachante123"),
            PerfilDeUsuario.DESPACHANTE,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(despachanteMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.ADMINISTRADOR, // Enum
            idSolicitante: Number(despachanteMock.id)
        }

        try {
            await useCase.execute(input)
        } catch (error) {
            expect(error).toBeInstanceOf(PermissionForbiddenError)

            if (error instanceof PermissionForbiddenError) {
                expect(error.message).toBe("Não foi possível registrar o usuário");
                expect(error.violations.message).toBe("Somente adminstradores podem registrar usuarios")
            }
        }

        await expect(useCase.execute(input))
            .rejects.toMatchObject({
                message: "Não foi possível registrar o usuário"
            });
    })

    it("Impedir Operador cadastrar Administrador", async () => {
        const despachanteMock = new Usuario(
            "Despachante Test",
            "Despachante@test.com",
            "Despachante",
            new SenhaHash("Despachante123"),
            PerfilDeUsuario.OPERADOR,
            1
        )

        const senhaHash = "hash-ficticio"

        hasher.mockResolvedValue(new SenhaHash(senhaHash))

        const useCase = new RegistrarUsuarioUseCase(userRepositoryMock, passwordHasherMock)

        findByIdMock.mockResolvedValue(despachanteMock)

        const input = {
            nome: "André Marques",
            email: "andre@teste.com",
            login: "andre.marques",
            senha: senhaHash, // Value Object
            perfil: PerfilDeUsuario.ADMINISTRADOR, // Enum
            idSolicitante: Number(despachanteMock.id)
        }

        try {
            await useCase.execute(input)
        } catch (error) {
            expect(error).toBeInstanceOf(PermissionForbiddenError)

            if (error instanceof PermissionForbiddenError) {
                expect(error.message).toBe("Não foi possível registrar o usuário");
                expect(error.violations.message).toBe("Somente adminstradores podem registrar usuarios")
            }
        }

        await expect(useCase.execute(input))
            .rejects.toMatchObject({
                message: "Não foi possível registrar o usuário"
            });
    })
});