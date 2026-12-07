import type { UserRepository } from "@/application/ports/out/user-repository.js";

export class AutenticarUsuarioUseCase{
    constructor(private readonly userRepository: UserRepository){}
}