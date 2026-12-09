import type { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";

export interface TokenGenerator{
    generateToken(id: number, login:string, perfil: PerfilDeUsuario): Promise<string>;
};