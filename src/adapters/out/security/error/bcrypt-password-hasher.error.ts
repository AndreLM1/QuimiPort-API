export class BcryptErrorValidation extends Error{
    constructor(message: string){
        super(message);
        this.name= "Bcrypt Hasher Error"
    }
}