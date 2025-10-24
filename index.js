const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'dados','clientes.json');

/** 
 * @returns {Array<Object>}
*/

function carregarClientes() {
    try {
        if (!fs.existsSync(DB_FILE)) {
            console.log('Arquivo de clientes não encontrado. Retornando lista vazia.');
            return [];
        }
        const data = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(data);

    } catch (error) {
        console.error('Erro ao carregar clientes:', error);
        return [];
    }
}
/**
 * 
 * @param {Array<Object} clientes 
 */

function salvarClientes(clientes) {
    try {
        const dir = path.dirname(DB_FILE);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }
        const data = JSON.stringify(clientes, null, 4);
        fs.writeFileSync(DB_FILE, JSON.stringify(clientes, null, 2), 'utf-8');
        console.log(`\n Clientes salvos com sucesso em: ${DB_FILE}`);
    } catch (error) {
        console.error('Erro ao salvar clientes:', error.message);
    }
}

/**
 * @param {string} nome
 * @param {string} cpf
 * @param {int} cep
 * @param {string} rua
 * @param {string} cidade
 * @param {string} estado
 */

function adicionarCliente(nome,cpf,cep,rua,cidade,estado) {
    const clientes = carregarClientes();
    const novoCliente = {
          id: Date.now(),
            nome: nome,
            cpf: cpf,
            data_criacao: new Date().toISOString(),
            cep: numero,
            rua: nome,
            cidade: nome,
            estado: nome
    }
   

    clientes.push(novoCliente);
    salvarClientes(clientes);
    console.log(`\n Cliente ${novoCliente.nome} adicionado com sucesso!`);
 };
module.exports = {
    adicionarCliente,
    carregarClientes,
    salvarClientes
};