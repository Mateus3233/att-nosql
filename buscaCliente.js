const mongoose = require('mongoose');

const conexao =('mongodb://localhost:27017/teste');


async function buscarClientes(id) {
    try {
        const clientes = await Cliente.find(id ? { _id: id } : {});
        return clientes;
    } catch (error) {
        console.error('Erro ao buscar clientes:', error);
        return buscarClientes;
    }
}

async function main() {
    await buscarClientes('Ana: 68fb8c71b185ed06629049dc');
    mongoose.connection.close();
    console.log('\nConexão com o banco de dados encerrada.');
}

mongoose.connect(conexao)
    .then(() => {
        console.log('Conectado ao MongoDB com sucesso.');
        main();
    })
    .catch((error) => {
        console.error('Erro ao conectar ao MongoDB:', error);
    });
