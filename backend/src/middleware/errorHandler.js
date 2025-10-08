export function errorHendler(err, req, res, next) { // Função middleware para tratamento de erros
    // Exibe o erro no console para fins de depuração
    console.log(err);

    // Define o código de status HTTP (padrão: 500 - erro interno do servidor)
    const statusCode = err.statusCode || 500;

    // Define a mensagem de erro (padrão: "Internal Server Error")
    const message = err.message || "Internal Server Error";

    // Envia a resposta JSON com os detalhes do erro
    res.status(statusCode).json({
        success: false,      // Indica que a operação falhou
        statusCode,          // Código de status HTTP
        message              // Mensagem de erro
    });
};
