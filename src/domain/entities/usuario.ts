import { PerfilDeUsuario } from "@/domain/enums/perfil-de-usuario.enum.js";
import { SenhaHash } from "@/domain/object-values/senha-hash.object.value.js"

export class Usuario{
    constructor(
        public nome: string,
        public email: string,
        public login: string,
        private readonly _senha: SenhaHash, // Value Object
        public perfil: PerfilDeUsuario, // Enum
        public id?: number
    ){}

    public get senha(): SenhaHash{
        return this._senha
    }
}


