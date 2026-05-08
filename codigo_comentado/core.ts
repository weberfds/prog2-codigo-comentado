const jsonFilePath = __dirname + '/data.temp.json'; // Define o caminho do arquivo JSON
const list: string[] = await loadFromFile(); // Carrega os dados do arquivo para a lista


async function loadFromFile() { // Função para carregar dados do arquivo
  try {
    const file = Bun.file(jsonFilePath); // Abre o arquivo JSON
    const content = await file.text(); // Lê o conteúdo do arquivo como texto
    return JSON.parse(content) as string[]; // Converte o texto JSON em array de strings
  } catch (error: any) { // Captura erros
    if (error.code === 'ENOENT') // Verifica se o arquivo não existe
      return []; // Retorna lista vazia caso o arquivo não exista
    throw error; // Lança o erro caso seja outro problema
  }
}


async function saveToFile() { // Função para salvar dados no arquivo
  try {
    await Bun.write(jsonFilePath, JSON.stringify(list)); // Salva a lista no arquivo em formato JSON
  } catch (error: any) { // Captura erros
   throw new Error("Erro ao salvar os dados no arquivo: " + error.message); // Lança mensagem personalizada de erro
  }
}


async function addItem(item: string) { // Função para adicionar item na lista
  list.push(item); // Adiciona o item no array
  await saveToFile(); // Salva as alterações no arquivo
}


async function getItems() { // Função para retornar todos os itens
  return list; // Retorna a lista
}


async function updateItem(index: number, newItem: string) { // Função para atualizar um item da lista
  if (index < 0 || index >= list.length) // Verifica se o índice é inválido
    throw new Error("Index fora dos limites"); // Lança erro se estiver fora do array

  list[index] = newItem; // Atualiza o item na posição informada
  await saveToFile(); // Salva as alterações no arquivo
}


async function removeItem(index: number) { // Função para remover item da lista
  if (index < 0 || index >= list.length) // Verifica se o índice é inválido
    throw new Error("Index fora dos limites"); // Lança erro se estiver fora do array

  list.splice(index, 1); // Remove 1 item da posição informada
  await saveToFile(); // Salva as alterações no arquivo
}


export default { addItem, getItems, updateItem, removeItem }; // Exporta as funções para uso em outros arquivos