# 📝 Gerenciador de Posts - CRUD com React, TypeScript e Axios

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

Uma aplicação web desenvolvida para demonstrar a integração completa de operações **CRUD** (*Create, Read, Update, Delete*) utilizando **React**, **TypeScript** e a biblioteca **Axios** para consumo de APIs REST.

---

## 📋 Sobre o Projeto

Este projeto consome a API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/) para simular o gerenciamento de postagens em tempo real. Ele serve como referência prática para manipulação de estados no React (`useState` e `useEffect`), tipagem estática de dados de requisição e atualização otimista da interface do usuário.

### ✨ Funcionalidades

* **Leitura (`GET`):** Carrega automaticamente os 5 primeiros posts da API ao inicializar a aplicação.
* **Criação (`POST`):** Permite cadastrar novos posts através de um formulário controlado, adicionando-os imediatamente ao topo da listagem.
* **Edição (`PUT`):** Reutiliza o mesmo formulário para editar posts existentes, preenchendo os campos automaticamente e permitindo cancelar a operação.
* **Exclusão (`DELETE`):** Remove postagens da lista e limpa o formulário caso o item excluído esteja em modo de edição no momento.

---

## 🚀 Tecnologias Utilizadas

* **[React](https://reactjs.org/):** Biblioteca para construção da interface de usuário baseada em componentes.
* **[TypeScript](https://www.typescriptlang.org/):** Superset JavaScript que adiciona tipagem estática ao código (ex: interface `PostProps`).
* **[Axios](https://axios-http.com/):** Cliente HTTP baseado em *Promises* para realizar requisições assíncronas (`async/await`).
* **[JSONPlaceholder](https://jsonplaceholder.typicode.com/):** API REST fake utilizada para testes e prototipagem.

---

## ⚙️ Como Executar o Projeto

Siga os passos abaixo para rodar a aplicação em sua máquina local:

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em seu ambiente.

### Passo a passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/paulo-borges/seu-repositorio.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd seu-repositorio
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   # ou
   yarn install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   
   npm start
   ```

5. **Acesse no navegador:**
   Abra o endereço exibido no terminal (geralmente `http://localhost:5173` ou `http://localhost:3000`).

---

## 💡 Observações Técnicas

* **Simulação de Persistência:** Como a API do *JSONPlaceholder* é voltada para testes, as requisições `POST`, `PUT` e `DELETE` retornam o status de sucesso (`200` ou `201`), mas não alteram o banco de dados real do servidor. Para refletir as mudanças na tela, o estado local (`arrPost`) é atualizado dinamicamente após o retorno da requisição.
* **Reutilização de Formulário:** O estado `idPostEditando` controla dinamicamente o comportamento do formulário, alternando entre o modo de criação (`null`) e o modo de edição (`id` do post).

---

## 👨‍💻 Autor

Desenvolvido por **[Dev Borges]**

* [![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/paulo-borges-de-almeida-b543b3242/)
* [![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/Paulo-Borges)

---

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para utilizá-lo e modificá-lo para fins de estudo e portfólio.
