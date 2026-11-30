import type { PasswordHasher } from "@/application/ports/out/password-hasher-repository.js"
import { SenhaHash } from "@/domain/object-values/senha-hash.object.value.js";
import bcrypt from "bcrypt"

export class BcryptPasswordHasherAdapter implements PasswordHasher {

    private readonly saltRounds: number;

    constructor() {
        this.saltRounds = 12
    }

    async hash(senha: string): Promise<SenhaHash> {    
        return new SenhaHash(await bcrypt.hash(senha, this.saltRounds))               
    }

    async comparar(senha: string, senhaHash: SenhaHash): Promise<boolean> {
        return await bcrypt.compare(senha, senhaHash.acessarSenha)
    }
}