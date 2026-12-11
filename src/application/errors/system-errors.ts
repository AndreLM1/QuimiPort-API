import type  { GeneralErrorInterface } from "@/application/errors/interface.errors.js"

export class PermissionForbiddenError extends Error{
    constructor( public readonly violations: GeneralErrorInterface, message: string){
        super(message);
        this.name="PermissionForbidenError"
    }
}
export class SystemErrors extends Error{
    constructor( public readonly violations: GeneralErrorInterface, message: string){
        super(message);
        this.name="SystemErrors"
    }
}