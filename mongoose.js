const mongoose = require('mongoose');

const conexao =('mongodb://localhost:27017/teste');

const clienteSchema = new mongoose.Schema({
    nome:{
        type: String,
        required:[ true, 'O campo nome é obrigatório.'], //true
        trim: true
    },
    cpf:{
        type: String,
        required:[ true, 'O campo cpf é obrigatório.'], //true
        unique: true,
        match: [/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/, 'Por favor, insira um CPF válido no formato XXX.XXX.XXX-XX.'],
        trim: true
    },
    data_cadastro:{
        type: Date,
        default: Date.now
    },
});

const Cliente = mongoose.model('Cliente', clienteSchema);

async function adicionarCliente(nome, cpf) {
    try {
        const novoCliente = new Cliente({ nome, cpf });
        await novoCliente.save();
        console.log(`Cliente ${nome} adicionado com sucesso!`);
    } catch (error) {
        if (error.code === 11000) {
            console.error(`\nErro: CPF já existe no banco de dados.`);
        }
        else if (error.name === 'ValidationError') {
            console.error('\nErro de validação:', error.message);
        } else {
            console.error('\nErro ao adicionar cliente:', error.message);
        }
    }
}

async function main() {
   await adicionarCliente('Ana', '123.456.789-00');
   await adicionarCliente('Gisele', '987.654.321-00');
   await adicionarCliente('Leão', '444.555.666-00');
   await adicionarCliente('Mateus', '111.222.333-44');

   await adicionarCliente('Leão', '444.555.666-00');
   await adicionarCliente('', '444.555.666');
   await adicionarCliente('', '444.555.666-00');
   await adicionarCliente('Leão', '');
    mongoose1.connection.close();
   console.log('\nConexão com o banco de dados encerrada.');
}

// mongoose.connect(conexao)
//     .then(() => {
//         console.log('Conectado ao MongoDB com sucesso.');
//         return main();
//     })
//     .catch((error) => {
//         console.error('Erro ao conectar ao MongoDB:', error);
//     });

// async function buscarClientes(id) {
//     try {
//         const clientes = await Cliente.find(id ? { _id: id } : {});
//         return clientes;
//     } catch (error) {
//         console.error('Erro ao buscar clientes:', error);
//         return buscarClientes;
//     }
// }

mongoose.connect(conexao)
    .then(() => {
        console.log('Conectado ao MongoDB com sucesso.');
        main();
    })
    .catch((error) => {
        console.error('Erro ao conectar ao MongoDB:', error);
    });

// module.exports = {
//     adicionarCliente,
//     buscarClientes
// };