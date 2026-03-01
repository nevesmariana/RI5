export class Empresa {
    #cnpj

    constructor(razaoSocial, nomeFantasia, cnpj, endereco, funcionarios = []) {
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.endereco = endereco
        this.funcionarios = funcionarios
    }

    get cnpj() {
        return this.#cnpj
    }
}