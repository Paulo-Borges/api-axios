import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './App.css';

interface PostProps {
  userId: string | number;
  id: string | number;
  title: string;
  body: string;
}

function App() {
  const [arrPost, setArrPost] = useState<PostProps[]>([]);

  // Estados para controlar os campos do formulário
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novoBody, setNovoBody] = useState("");

  // Estado para controlar o ID do post que está sendo editado (null se for criação)
  const [idPostEditando, setIdPostEditando] = useState<string | number | null>(null);

  useEffect(() => {
    const requisicaoApi = async () => {
      try {
        const respostaApi = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5");
        setArrPost(respostaApi.data);
      } catch (error) {
        console.log("Erro ao buscar posts:", error);
      }
    };

    requisicaoApi();
  }, []);

  // Função para lidar com o envio (Criação ou Atualização)
  const salvarPost = async (e: React.FormEvent) => {
    e.preventDefault();

    if (idPostEditando !== null) {
      // --- LÓGICA DE PUT (ATUALIZAÇÃO) ---
      try {
        const resposta = await axios.put<PostProps>(
          `https://jsonplaceholder.typicode.com/posts/${idPostEditando}`,
          {
            id: idPostEditando,
            title: novoTitulo,
            body: novoBody,
            userId: 1,
          }
        );

        console.log("Post atualizado com sucesso:", resposta.data);

        // Atualiza o estado local substituindo o post alterado
        setArrPost(
          arrPost.map((post) => (post.id === idPostEditando ? resposta.data : post))
        );

        // Limpa o estado de edição e os campos
        setIdPostEditando(null);
        setNovoTitulo("");
        setNovoBody("");
      } catch (error) {
        console.log("Erro ao atualizar o post:", error);
      }
    } else {
      // --- LÓGICA DE POST (CRIAÇÃO - Código que você já tinha) ---
      try {
        const resposta = await axios.post<PostProps>("https://jsonplaceholder.typicode.com/posts", {
          title: novoTitulo,
          body: novoBody,
          userId: 1,
        });

        console.log("Post criado com sucesso:", resposta.data);
        setArrPost([resposta.data, ...arrPost]);
        setNovoTitulo("");
        setNovoBody("");
      } catch (error) {
        console.log("Erro ao criar o post:", error);
      }
    }
  };

  // Função para preparar o formulário para edição
  const iniciarEdicao = (post: PostProps) => {
    setIdPostEditando(post.id);
    setNovoTitulo(post.title);
    setNovoBody(post.body);
  };

  const deletarPost = async (id: string | number) => {
    try {
       await axios.delete<PostProps>(`https://jsonplaceholder.typicode.com/posts/${id}`);

       console.log(`Post ${id} excluido com sucesso!`)

   // Atualiza o estado local filtrando o array para remover o post excluído
      setArrPost(arrPost.filter((post) => post.id !== id));

      // Opcional: Se o usuário estiver editando o post que acabou de ser excluído, limpa o formulário
      if (idPostEditando === id) {
        setIdPostEditando(null);
        setNovoTitulo("");
        setNovoBody("");
      }
    } catch (error) {
      console.log("Erro ao deletar o post:", error);
    }
  };

  return (
    <>
      <h1>Axios (POST e PUT e Delete)</h1>

      {/* Formulário único para Cadastrar ou Editar */}
      <form onSubmit={salvarPost} style={{ marginBottom: "20px" }}>
        <div>
          <input 
            type="text" 
            placeholder="Título do post" 
            value={novoTitulo} 
            onChange={(e) => setNovoTitulo(e.target.value)} 
          />
        </div>
        <div style={{ marginTop: "10px" }}>
          <textarea 
            placeholder="Conteúdo do post" 
            value={novoBody} 
            onChange={(e) => setNovoBody(e.target.value)} 
          />
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>
          {idPostEditando !== null ? "Salvar Alterações" : "Cadastrar Post"}
        </button>
        {idPostEditando !== null && (
          <button 
            type="button" 
            onClick={() => { setIdPostEditando(null); setNovoTitulo(""); setNovoBody(""); }}
            style={{ marginTop: "10px", marginLeft: "10px" }}
          >
            Cancelar
          </button>
        )}
      </form>

      {/* Listagem dos posts */}
      <ul>
        {arrPost.map((post) => (
          <li key={post.id} style={{ marginBottom: "15px" }}>
            <div>
              <strong>{post.title}</strong> - {post.body}
            </div>
            <button onClick={() => iniciarEdicao(post)} style={{ marginTop: "5px" }}>
              Editar
            </button>
            {/* --- BOTÃO DE EXCLUIR --- */}
              <button onClick={() => deletarPost(post.id)} style={{ color: "red" }}>
                Excluir
              </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
