import * as transportModel from "./../models/transportModel.js";

export const listarTodos = async (req, res) => {
  try {
    const transporte = await transportModel.encontreTodos();

    if (!transporte || transporte.length === 0) {
      res.status(404).json({
        total: transporte.length,
        mensagem: "Não há transportes publicos no sistema",
        transporte,
      });
    }

    res.status(200).json({
      total: transporte.length,
      mensagem: "Lista de transporte",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const linha = async (req, res) => {
  try {
    const linha = req.params.linha;
    const transporte = await transportModel.linha(linha);

    if (!transporte || transporte.length === 0) {
      return res.status(404).json({
        erro: "transporte não encontrado",
        mensagem: "Verifique o id do transporte",
        linha: linha,
      });
    }

    res.status(200).json({
      message: "linha encontrada",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const horario = async (req, res) => {
  try {
    const horario = req.params.horario;
    const transporte = await transportModel.horario(horario);

    if (!transporte) {
      return res.status(404).json({
        erro: "transporte não encontrado",
        mensagem: "Verifique o id do transporte",
        id: id,
      });
    }

    res.status(200).json({
      message: "transporte encontrado",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const origem = async (req, res) => {
  try {
    const origem = req.params.origem;
    const transporte = await transportModel.origem(origem);

    if (!transporte) {
      return res.status(404).json({
        erro: "transporte não encontrado",
        mensagem: "Verifique o id do transporte",
        transporte: transporte,
      });
    }

    res.status(200).json({
      message: "transporte encontrado",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const destino = async (req, res) => {
  try {
    const destino = req.params.destino;
    const transporte = await transportModel.destino(destino);

    if (!transporte) {
      return res.status(404).json({
        erro: "transporte não encontrado",
        mensagem: "Verifique o id do transporte",
        transporte: transporte,
      });
    }

    res.status(200).json({
      message: "transporte encontrado",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const status = async (req, res) => {
  try {
    const status = req.params.status;
    const transporte = await transportModel.status(status);

    if (!transporte) {
      return res.status(404).json({
        erro: "transporte não encontrado",
        mensagem: "Verifique o id do transporte",
        status: status,
      });
    }

    res.status(200).json({
      message: "Livro encontrado",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const listarUm = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const transporte = await transportModel.encontreUm(id);

    if (!transporte) {
      return res.status(404).json({
        erro: "Livro não encontrado",
        mensagem: "Verifique o id do transporte",
        id: id,
      });
    }

    res.status(200).json({
      message: "Livro encontrado",
      transporte,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro interno de servidor",
      detalhes: error.message,
      status: 500,
    });
  }
};

export const criar = async (req, res) => {
  try {
    const { id, linha, origem, destino, horario, tarifa, veiculo, status } =
      req.body;
    const data = req.body

    const dado = {
        id, linha, origem, destino, horario, tarifa, veiculo, status
    }

    const camposObrigatorios = [ 'linha', 'origem', 'destino']

    const faltando = camposObrigatorios.filter( campo => !data[campo])

    if (faltando.length > 0) {
        return res.status(400).json({
          erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
        });
      }


    if (tarifa.length <= 0) {
      res.status(400).json({
        message: "a tarifa deve ser um valor maior que 0",
      });
    }

    if (origem != destino) {
      res.status(400).json({
        message: "a origem e o destino não podem ser iguais",
      });
    }

    const novotransporte = await transportModel.criar(req.body);

    res.status(201).json({
      mensagem: "transporte criado com sucesso!",
      transporte: novotransporte,
    });

    
  } catch (error) {
    res.status(500).json({
      erro: "erro o criar transporte",
      detalhes: error.message,
    });
  }
};

export const deletar = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const transporteExiste = await transportModel.encontreUm(id);

    if (!transporteExiste) {
      return res.status(404).json({
        erro: "O transporte com esse id não encontrado",
        id: id,
      });
    }

    await transportModel.deletar(id);

    res.status(200).json({
      message: "transporte apagado com sucesso",
      transporteRemovido: transporteExiste,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao apagar o transporte",
      detalhes: error.message,
    });
  }
};

export const atualizar = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const dados = req.body;

    const transporteExiste = await transportModel.encontreUm(id);

    if (!transporteExiste) {
      return res.status(404).json({
        erro: "Esse transporte não existe",
        id: id,
      });
    }

    const transporteAtualizado = await transportModel.atualizar(id, dados);

    return res.status(200).json({
      mensagem: "transporte atualizado com sucesso!",
      transportes: transporteAtualizado,
    });
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao atualizar transporte",
      detalhes: error.message,
    });
  }
};
