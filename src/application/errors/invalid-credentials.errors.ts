import type { GeneralErrorInterface } from "./interface.errors.js";

export class InvalidCredentialsErrors extends Error{
    constructor(public readonly violations: GeneralErrorInterface, message: string){
            super(violations.message);
            this.name= "InvalidCredentialsErrors"
        }
}