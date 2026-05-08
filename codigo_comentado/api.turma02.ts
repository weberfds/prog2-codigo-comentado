import todo from "./core.ts"; // Importa as funções do arquivo core.ts

const server = Bun.serve({ // Cria o servidor usando Bun
  port: 3000, // Define a porta do servidor

  routes: { // Define as rotas da aplicação

    "/": new Response(Bun.file("./public/index.html")), // Retorna o arquivo HTML principal

    "/api/todo": { // Rota principal do todo

      GET: async () => { // Método GET para listar itens
        const items = await todo.getItems() // Busca os itens salvos
        return Response.json(items) // Retorna os itens em JSON
      },

      POST: async (req) => { // Método POST para adicionar item
        const data = await req.json() as any; // Lê os dados enviados no corpo da requisição
        const item = data.item || null; // Obtém o item enviado

        if (!item) // Verifica se o item foi enviado
          return Response.json(
            'Por favor, forneça um item para adicionar.',
            { status: 400 }
          ); // Retorna erro 400

        await todo.addItem(item); // Adiciona o item na lista
        return Response.json(data); // Retorna os dados enviados
      },
    },

    "/api/todo/:index": { // Rota para item específico usando índice

      PUT: async (req) => { // Método PUT para atualizar item
        const index = parseInt(req.params.index); // Converte o índice da URL para número

        if (isNaN(index)) // Verifica se o índice é inválido
          return Response.json(
            'Índice inválido. um número inteiro é esperado.',
            { status: 400 }
          ); // Retorna erro 400

        const data = await req.json() as any; // Lê os dados enviados
        const newItem = data.newItem || null; // Obtém o novo valor do item

        if (!newItem) // Verifica se o novo item foi enviado
          return Response.json(
            'Por favor, forneça um novo item para atualizar.',
            { status: 400 }
          ); // Retorna erro 400

        try {
          await todo.updateItem(index, newItem); // Atualiza o item
          return Response.json(
            `Item no índice ${index} atualizado para "${newItem}".`
          ); // Retorna mensagem de sucesso
        } catch (error: any) { // Captura erros
          return Response.json(error.message, { status: 400 }); // Retorna erro
        }
      },

      DELETE: async (req) => { // Método DELETE para remover item
        const index = parseInt(req.params.index); // Converte o índice para número

        if (isNaN(index)) // Verifica se o índice é inválido
          return Response.json('Índice inválido.', { status: 400 }); // Retorna erro 400

        try {
          await todo.removeItem(index); // Remove o item
          return Response.json(
            `Item no índice ${index} removido com sucesso.`
          ); // Retorna mensagem de sucesso
        } catch (error: any) { // Captura erros
          return Response.json(error.message, { status: 400 }); // Retorna erro
        }
      },
    },

    // EXEMPLO BÁSICO

    "/api/exemplo": { // Rota de exemplo

      GET: () => { // Método GET
        return new Response(
          `Esse é o exemplo: ${Date.now()}`
        ) // Retorna timestamp atual
      },

      POST: async (req) => { // Método POST
        const data = await req.json() as any; // Lê os dados enviados
        data.recebidoEm = new Date().toLocaleDateString("pt-BR"); // Adiciona data atual
        return Response.json(data); // Retorna os dados atualizados
      },
    },

    "/api/exemplo/:id": { // Rota de exemplo com parâmetro id

      PUT: async (req, params) => { // Método PUT
        const { id } = req.params; // Obtém o id da URL
        const data = await req.json() as any; // Lê os dados enviados

        data.id = id; // Adiciona o id nos dados
        data.recebidoEm = new Date().toLocaleDateString("pt-BR"); // Adiciona data atual

        return Response.json(data); // Retorna os dados
      },

      PATCH: async (req, params) => { // Método PATCH
        const { id } = req.params; // Obtém o id da URL
        const data = await req.json() as any; // Lê os dados enviados

        data.chavesAtualizadas = Object.keys(data); // Lista as chaves atualizadas
        data.id = id; // Adiciona o id
        data.atualizadoEm = new Date().toLocaleDateString("pt-BR"); // Adiciona data atual

        return Response.json(data); // Retorna os dados
      },

      DELETE: (req, params) => { // Método DELETE
        const { id } = req.params; // Obtém o id da URL

        return new Response(
          `Recurso com id ${id} deletado`,
          { status: 200 }
        ); // Retorna mensagem de sucesso
      }
    }

    // FIM DO EXEMPLO BÁSICO
  },

  async fetch(req) { // Função executada quando rota não existe
    return new Response(`Not Found`, { status: 404 }); // Retorna erro 404
  },
});

console.log(
  `Server running at http://localhost:${server.port}`
); // Exibe no console a URL do servidor