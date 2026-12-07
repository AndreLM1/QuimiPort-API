import { jest } from "@jest/globals";
import type { UserRepository } from "@/application/ports/out/user-repository.js"
import { Usuario } from "@/domain/entities/usuario.js";

export const registrarMock = jest
    .fn<UserRepository["registrar"]>()
    .mockImplementation(async (usuario) => {
        return usuario
    });

export const findByIdMock = jest
    .fn<UserRepository["findById"]>()


export const findAllMock = jest
.fn<UserRepository["findAll"]>();


export const alterarMock = jest
.fn<UserRepository["alterar"]>()
.mockResolvedValue(null);
export const exlcuirMock = jest
.fn<UserRepository["excluir"]>();

export const  findByEmailMock = jest
.fn<UserRepository["findByEmail"]>()
.mockResolvedValue(null);

export const findByLoginMock = jest
.fn<UserRepository["findByLogin"]>()
.mockResolvedValue(null);

export const userRepositoryMock: UserRepository = {
    registrar: registrarMock,
    findById: findByIdMock,
    findAll: findAllMock,
    alterar: alterarMock,
    excluir: exlcuirMock,
    findByEmail: findByEmailMock,
    findByLogin: findByLoginMock
};