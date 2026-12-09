import { describe, it, expect } from "@jest/globals";
import { BcryptPasswordHasherAdapter } from "@/adapters/out/security/bcrypt-password-hasher.adapter.js"
import { SenhaHash } from "@/domain/object-values/senha-hash.object.value.js"
import { BcryptErrorValidation } from "@/adapters/out/security/error/bcrypt-password-hasher.error.js"


describe("Passdowrd Hasher Validation ", () => {
    it("Deverá realizar o hasher da senha", async () => {
        const senhaSegura = await new BcryptPasswordHasherAdapter().hash("1234")
        expect(senhaSegura).toBeInstanceOf(SenhaHash)

    });

    it("Deverá comparar a senha hasehada com a senha informada", async () => {
        const senhaSegura = await new BcryptPasswordHasherAdapter().hash("1234")
        const senhaComparada = await new BcryptPasswordHasherAdapter().comparar("1234", senhaSegura)
        expect(senhaComparada).toBe(true)
    })

    it("Deverá  lançar uma exception do tipo Bcryp Error Validation, quando a senha digitada for errada", async () => {

        try {
            const senhaSegura = await new BcryptPasswordHasherAdapter().hash("1234")
            await new BcryptPasswordHasherAdapter().comparar("ADMIN", senhaSegura)
        } catch (error) {
            expect(error).toBeInstanceOf(BcryptErrorValidation)
            if(error instanceof BcryptErrorValidation){
                expect(error.message).toBe("Senha errada")
            }
        }   
    })
})