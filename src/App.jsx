import { useState } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("");
  const [produtos, setProdutos] = useState([]);

  function cadastrarProduto(e) {
  e.preventDefault();

  if (!nome.trim()) {
    alert("Digite o nome do produto.");
    return;
  }

  if (!categoria.trim()) {
    alert("Digite a categoria.");
    return;
  }

  if (preco === "" || Number(preco) <= 0) {
    alert("O preço deve ser maior que zero.");
    return;
  }
  function excluirProduto(index) {
  const novaLista = produtos.filter((_, i) => i !== index);
  setProdutos(novaLista);
}

  const novoProduto = {
    nome,
    preco,
    categoria,
  };

  setProdutos([...produtos, novoProduto]);

  setNome("");
  setPreco("");
  setCategoria("");
}

  return (
    <div className="container">
      <h1>Cadastro de Produtos</h1>

      <form onSubmit={cadastrarProduto}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />

        <input
          type="text"
          placeholder="Categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        />

        <button type="submit">Cadastrar</button>
      </form>

      <h2>Produtos Cadastrados ({produtos.length})</h2>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Preço</th>
              <th>Categoria</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {produtos.map((produto, index) => (
              <tr key={index}>
                <td>{produto.nome}</td>
                <td>
  {Number(produto.preco).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })}
</td>
                <td>{produto.categoria}</td>
                <td>
  <button onClick={() => excluirProduto(index)}>
    Excluir
  </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;