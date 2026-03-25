Este é um projeto completo de gerenciamento de usuários, onde apliquei conceitos fundamentais de desenvolvimento web moderno. A aplicação permite Criar, Ler e Deletar usuários, integrando um Front-end em React com um Back-end em Node.js e banco de dados via Prisma.

Funcionalidades Principais
Cadastro Dinâmico: Captura de dados (Nome, Idade, Email) utilizando useRef para melhor performance.

Listagem em Tempo Real: Consumo de API assíncrona com axios e atualização de estado com useState.

Exclusão Instantânea: Remoção de registros do banco de dados com feedback visual imediato na interface.

Interface Responsiva: Design limpo, centralizado e focado na experiência do usuário (UX).

Tecnologias e Ferramentas
Front-end (Client)
React + Vite: Estrutura ágil e componentização.

Axios: Cliente HTTP para comunicação com o servidor.

Hooks: Uso estratégico de useEffect, useState e useRef.

CSS Moderno: Layouts baseados em Flexbox e variáveis de cores.

Back-end (Server)
Node.js & Express: Criação de rotas robustas e rápidas.

Prisma ORM: Modelagem de dados e consultas seguras ao banco.

CORS: Configuração de segurança para integração entre domínios.

Rotas da API (Endpoints)MétodoRotaDescriçãoGET/usuariosRetorna todos os usuários cadastrados.POST/usuariosCria um novo usuário no banco de dados.PUT/usuarios/:idAtualiza as informações de um usuário específico.DELETE/usuarios/:idRemove um usuário permanentemente.

Como Instalar e Rodar
Pré-requisitos
Node.js instalado.

Uma conta no MongoDB Atlas (ou banco local).

Passo 1: Configurar o Servidor (Back-end)
Acesse a pasta da API: cd server

Instale as dependências: npm install

Crie um arquivo .env e adicione sua URL de conexão:

Snippet de código
DATABASE_URL="mongodb+srv://usuario:senha@cluster.mongodb.net/meubanco"
Gere o cliente do Prisma: npx prisma generate

Inicie o servidor: node --watch server.js

Passo 2: Configurar o Site (Front-end)
Acesse a pasta: cd frontend

Instale as dependências: npm install

Inicie a aplicação: npm run dev

Aprendizados Técnicos
Durante o desenvolvimento, resolvi desafios importantes como:

Conexão de Portas: Ajuste de políticas de CORS para permitir a troca de dados entre o React (5173) e o Node (3000).

Gerenciamento de Estado: Sincronização da interface com o banco de dados após ações de cadastro e deleção.

Manipulação de DOM Virtual: Uso do map() para renderização eficiente de listas dinâmicas.
