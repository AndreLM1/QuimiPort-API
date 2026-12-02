import type { Usuario } from "@/domain/entities/usuario.js";

export interface UserRepository{
    registrar(usuario: Usuario): Promise<Usuario>;
    findAll(): Promise<Usuario[]>;
    alterar(usuario: Usuario): Promise<Usuario | null>;
    excluir(id: number): Promise<boolean>;   
    findByEmail(email: string): Promise<Usuario | null>;
    findByLogin(login: string): Promise<Usuario | null>;
    findById(id: number): Promise<Usuario | null>;
}