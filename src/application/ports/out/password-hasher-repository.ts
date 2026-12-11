import type { SenhaHash } from "@/domain/object-values/senha-hash.object.value.js"

export interface PasswordHasher{
    // Método para hashear a senha
    hash(senha: string): Promise<SenhaHash>;
    // Método para comparar a senha recebida com a recuperada 
    comparar( senha: string, senhaHash:SenhaHash): Promise<boolean>
};