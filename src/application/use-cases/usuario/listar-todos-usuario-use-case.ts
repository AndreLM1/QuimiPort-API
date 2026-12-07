import type { UserRepository } from "@/application/ports/out/user-repository.js"
import type { Usuario } from "@/domain/entities/usuario.js";

export class ListarTodosUsuariosUseCase{
    constructor(private readonly userRepository: UserRepository){}

 async execute(): Promise<Usuario[]> {
         return  await this.userRepository.findAll(); 
     }
}