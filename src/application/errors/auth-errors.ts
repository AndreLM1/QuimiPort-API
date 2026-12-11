import type  { GeneralErrorInterface } from "@/application/errors/interface.errors.js"

export class InvalidTokenError extends Error {
    constructor(public readonly violations: GeneralErrorInterface, message: string) {
        super(message);
        this.name = "AuthenticationError"
    }
}
export class InactiveTokenError extends Error {
    constructor(public readonly violations: GeneralErrorInterface, message: string) {
        super(message);
        this.name = "AuthenticationError"
    }
}
export class ExpiredTokenError extends Error {
    constructor(public readonly violations: GeneralErrorInterface, message: string) {
        super(message);
        this.name = "AuthenticationError"
    }
}