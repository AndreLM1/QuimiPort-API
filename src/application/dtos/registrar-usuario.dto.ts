import type { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";


export interface InputRegistrarUsuarioDto {
    nome: string;
    email: string;
    login: string;
    senha: string; // Value Object
    perfil: PerfilDeUsuario // Enum
    idSolicitante: number
}