export class SenhaHash {
    private readonly _senha: string;

    constructor(senha: string) {
        this._senha = senha;
    }

    public get acessarSenha(): string {
        return this._senha;
    }
}