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
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(DB_FILE, JSON.stringify(clientes, null, 2), 'utf-8');
        console.log('Clientes salvos com sucesso.');
    } catch (error) {
        console.error('Erro ao salvar clientes:', error.message);
    }
}

/**
 * @param {string} nome
 * @param {string} cpf
 */

function adicionarCliente(nome,cpf) {
    const clientes = carregarClientes();
    const novoCliente = {
          id: Date.now(),
            nome: nome,
            cpf: cpf,
            data_criacao: new Date().toISOString()
    }
    };

    clientes.push(novoCliente);
    salvarClientes(clientes);
    console.log('\n Cliente ${nome} adicionado com sucesso!');

console.log('--- Iniciando Simulação NoSQL (Document Store em JSON) ---\n');
adicionarCliente('Ana', '987.654.321-00');
adicionarCliente('Gisele', '654.321.987-00');
adicionarCliente('Leão', '321.987.654-00');
adicionarCliente('Mateus', '159.753.486-00');

const clientesAtuais = carregarClientes();
console.log('\n Clientes atuais no banco de dados:');
console.log(clientesAtuais);
console.log("\n--- Finalizando Simulação NoSQL ---(Document Store em JSON) ---");