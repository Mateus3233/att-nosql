const { adicionarCliente, carregarClientes } = require('./index.js');

console.log('--- Iniciando Simulação NoSQL (Document Store em JSON) ---\n');
adicionarCliente('Mateus', '987.654.321-00');
adicionarCliente('Evelin', '654.321.987-00');
adicionarCliente('Carlos', '321.987.654-00');
adicionarCliente('Helena', '159.753.486-00');

const clientesAtuais = carregarClientes();
console.log('\n Clientes atuais no banco de dados:');
console.log(clientesAtuais);
console.log("\n--- Finalizando Simulação NoSQL ---(Document Store em JSON) ---");