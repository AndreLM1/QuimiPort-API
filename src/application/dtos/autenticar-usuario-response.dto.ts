import type { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";

export interface AutenticarUsuarioResponseDto{
    id: number;
    nome: string;
    login: string;
    perfil: PerfilDeUsuario;
    token: string;    
}