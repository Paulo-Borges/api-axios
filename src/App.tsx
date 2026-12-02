import axios from 'axios';
import React, { useEffect, useState } from 'react'
import './App.css'

interface PostProps {
   "userId": string,
    "id": string,
    "title": string,
    "body": string,
}

// const arrPost = [
//   {
//     "userId": 1,
//     "id": 1,
//     "title": "Borges React",
//     "descricao": "Estudo de React todo os dias"
//   }, 
//   {
//      "userId": 1,
//     "id": 2,
//     "title": "Borges .NET",
//     "descricao": "Estudo de C# todo os dias"
//   },
//   {
//      "userId": 1,
//     "id":3,
//     "title": "Borges Angular",
//     "descricao": "Estudo de Angular todo os dias"
//   },
//   {
//      "userId": 1,
//     "id": 4,
//     "title": "Borges SQL",
//     "descricao": "Estudo de SQL todo os dias"
//   },
// ]


function App() {
  const [arrPost, setArrPost] = useState<PostProps[]>([]);

  // Estados para controlar os campos do formulário de criação
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novoBody, setNovoBody] = useState("");

  useEffect(() => {
 const requisicaoApi = async () => {
    const respostaApi = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5");

    console.log(respostaApi.data)

    setArrPost(respostaApi.data)
  };

  requisicaoApi();
},[]);

const criarPost = async (e: React.FormEvent) => {
  e.preventDefault();


  try {
    const resposta = await axios.post<PostProps>("https://jsonplaceholder.typicode.com/posts?_limit=5", {
      title: novoTitulo,
      body: novoBody,
      userId: 1,
    });

    console.log("Post criado com sucesso:", resposta.data);

      // Atualiza o estado local adicionando o novo post retornado pela API no início da lista
      setArrPost([resposta.data, ...arrPost]);

      // Limpa os campos do formulário
      setNovoTitulo("");
      setNovoBody("");
  }
  catch(error) {
    console.log("Erro ao criar o post:", error);
  }

};
 

  return (
    <>
    <h1>Axios (menos código)</h1>

      {/* Formulário para disparar o método POST */}
      <form onSubmit={criarPost} style={{ marginBottom: "20px" }}>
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
        <button type="submit" style={{ marginTop: "10px" }}>Cadastrar Post</button>
      </form>

    {/* Listagem dos posts */}
    {arrPost.map((post) => (
      <li key={post.id} >
        <strong>{post.title}</strong>
        {post.body}</li>
    ))}
          
    </>
  )
}

export default App
