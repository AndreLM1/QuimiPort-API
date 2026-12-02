import type { SystemError } from "./system-interface.errors.js";

export class PermissionForbiddenError extends Error{
    constructor( public readonly violations: SystemError, message: string){
        super(message);
        this.name="PermissionForbidenError"
    }
}
export class SystemErrors extends Error{
    constructor( public readonly violations: SystemError, message: string){
        super(message);
        this.name="SystemErrors"
    }
}