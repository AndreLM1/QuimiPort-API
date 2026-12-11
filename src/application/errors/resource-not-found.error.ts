import type  { GeneralErrorInterface } from "@/application/errors/interface.errors.js"


export class ResourceNotFoundError extends Error{
    constructor(public readonly violations: GeneralErrorInterface, message: string){
        super(violations.message);
        this.name= "ResourceNotFoundError"
    }
}