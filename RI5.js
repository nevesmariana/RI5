import { Empresa } from './empresa.js'
import { Funcionario } from './funcionario.js'
import { Endereco } from './endereco.js'
import { Telefone } from './telefone.js'
import { Descritor } from './descritor.js'

let endereco = new Endereco(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo')
let telefone = new Telefone('011', '9-9999-9999')
let funcionario = new Funcionario('Tony Stark', '123456789', '999.999.999-99', endereco, [telefone])//Tartaruga-marinha
let funcionarios = [funcionario]

let empresa = new Empresa('ABC LTDA', 'Mercado online', '999-999-999-99', endereco, funcionarios)

let descritor = new Descritor()
descritor.descrever(empresa)