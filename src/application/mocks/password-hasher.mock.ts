import { jest } from "@jest/globals";
import type { PasswordHasher } from "@/application/ports/out/password-hasher-repository.js"
import { SenhaHash } from "@/domain/object-values/senha-hash.object.value.js";



export function getPassword( senhaHash: string ){
    return senhaHash
}

export const hasher = jest
.fn<PasswordHasher["hash"]>()

export const compare = jest
.fn<PasswordHasher["comparar"]>()

export const passwordHasherMock: PasswordHasher = {
    hash: hasher,
    comparar: compare
}