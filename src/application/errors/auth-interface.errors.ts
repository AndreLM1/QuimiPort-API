export interface AuthError{
    code: string; //Identificador estavel
    field: string; // Campo relacionado
    message: string; //Descricao da violacao
}