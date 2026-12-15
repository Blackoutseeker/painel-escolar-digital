**Instalação de dependências**

Execute:

```bash
yarn
```

**Rodando o projeto localmente**

```bash
yarn dev
```

**Visualizando o projeto no navegador**

**\*Acesse: http://localhost:3000**

<br>

📋 **Quem somos?**

Projeto desenvolvido pelos discentes do curso de Análise e Desenvolvimento de Sistemas da Universidade Federal do Cariri que propõe uma solução digital para fortalecer a comunicação entre a comunidade e as instituições educacionais da educação básica do Cariri cearense, garantindo integração em um ecossistema virtual unificado.

---

🔖**O projeto**

"Painel de Acompanhamento Escolar Digital", produto de software multiplataforma (web e aplicativo mobile). Centralizando todas as informações relevantes da jornada acadêmica do aluno em um só lugar.

---

🔖**Principais funcionalidades**

Dashboard Acadêmico: Consulta em tempo real de notas, frequência e boletins.

Sistema de Alertas e Notificações: Envio de alertas automáticos sobre faltas, notas baixas ou ocorrências.

Mural de Comunicação e Agenda Integrada: Para comunicados oficiais, datas de provas e eventos.

Canal de Interação Direta: Um chat seguro e monitorado para comunicação entre pais e professores.

---

📝**Possíveis Usos**

O Painel de Acompanhamento Escolar Digital beneficiará três perfis principais:

**Pais e Responsáveis:** Este grupo terá acesso facilitado a informações detalhadas e em tempo real sobre as notas, faltas e comunicados relacionados ao desempenho de seus filhos, possibilitando uma participação mais ativa e informada na jornada escolar.

**Professores e Coordenadores Pedagógicos:** Os educadores contarão com uma plataforma eficiente para registrar observações, interagir com as famílias e manter uma comunicação mais ágil, direta e documentada.

**Gestores e Secretarias Escolares:** Este grupo poderá otimizar processos administrativos, centralizar a comunicação oficial e fortalecer a imagem da instituição como uma parceira engajada na formação educacional dos alunos.

---

**O que é projeto físico de banco de dados?**

É uma etapa fundamental enquanto se planeja a implementação de um banco de dados real, com algum _SGBD_ (SQLite, MySQL, PostgreSQL, etc.). Enquanto na _modelagem lógica_ nos atentamos apenas às entidades, seus atributos e relacionamentos, na _modelagem física_ podemos avançar mais um passo e definir tipagem de dados, chaves primárias e estrangeiras, restrições e organização de tabelas, praticamente tornando o modelo em um _SQL_ executável.

**Por que ela é importante para quem está começando a aprender a programar?**

Ela permite a compreensão de como os dados são realmente armazenados, a escrita de código se torna melhor conforme o aprendizado, além da preparação profissional para projetos reais.

---

**Como prototipar um Wireframe e aplicar Design Centrado no Usuário?**

O desenvolvimento de sistemas digitais não envolve apenas programação. A forma como as pessoas **interagem** com esses sistemas influencia diretamente sua eficiência, acessibilidade e impacto social. A área de **Interface Humano-Computador (IHC)** busca justamente melhorar essa interação entre pessoas e tecnologia.

Uma prática essencial dentro desse processo é a criação de **wireframes**, que são representações visuais simples da estrutura de uma interface. Eles ajudam equipes de desenvolvimento a planejar telas, funcionalidades e fluxos antes da implementação final.

---

**Importância da Experiência do Usuário (UX)**

A Experiência do Usuário (UX) é fundamental para garantir que um sistema seja fácil, intuitivo e agradável de usar. Um bom design de interface ajuda as pessoas a realizarem tarefas com mais rapidez, menos erros e menos frustração, tornando a tecnologia mais acessível para diferentes tipos de usuários.

Quando um sistema possui uma interface bem planejada, os usuários conseguem entender suas funções com facilidade, o que aumenta a confiança e a satisfação durante o uso. Isso é importante tanto em aplicativos do dia a dia quanto em sistemas profissionais, como plataformas de estudo, bancos, hospitais e lojas virtuais.

Além de melhorar a experiência das pessoas, um bom UX também influencia diretamente na adoção de sistemas no mundo real. Usuários tendem a continuar utilizando ferramentas que são simples, organizadas e eficientes. Já sistemas confusos ou difíceis de navegar podem causar desinteresse e abandono.

> Sobre o design do nosso sistema: O design foi voltado para uma plataforma web, com visualização de desktop. As telas foram baseadas nos wireframes elaborados pela própria equipe no Projeto Integrado anterior. Além da empregabilidade da acessibilidade visual, com bons contrastes, também foram impostos componentes padronizados, tais como botões, inputs e menus; dessa forma, mantendo coerência visual. Também há a aplicação de Psicologia das Cores, guiando o usuário de forma sutil na tomada de ações e decisões ao utilizar o sistema.

- Link do protótipo no Figma: https://www.figma.com/design/R10IbkJCt2kdxHPKwKOYvd/Entreg%C3%A1vel-1---PI-3?node-id=0-1&t=z3btBQ9DJOS4LjEr-1
- Link de navegação do protótipo: https://www.figma.com/proto/R10IbkJCt2kdxHPKwKOYvd/Entreg%C3%A1vel-1---PI-3?node-id=53-256&p=f&t=z3btBQ9DJOS4LjEr-0&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=53%3A256

  ***

📝**O que é Arquitetura de Software?**

A arquitetura de software é utilizada para determinar a estrutura do sistema que será desenvolvido, tomando como base os objetivos do negócio. O software a ser desenvolvido é dividido em componentes que devem funcionar de forma independente e que podem ser alocados e reconfigurados de acordo com as demandas necessárias. É através da arquitetura de software que são definidas as características centrais da aplicação e onde é determinado o comportamento esperado dos seus componentes.

\*Qual sua importância no desenvolvimento de sistemas

Contribui para determinar uma visão clara e direcionada para o desenvolvimento da aplicação.

\*Como ela impacta:

escalabilidade: possuir componentes bem definidos facilita no processo de ampliação dos serviços para atender o aumento da demanda.

segurança: a separação dos componentes atende ao CIA(confidencialidade, integridade e disponibilidade ) da cibersegurança, permitindo que um módulo afetado não exponha o sistema por inteiro.

desempenho: é possível identificar de forma clara o tempo de resposta de cada componente e diagnosticar rapidamente a fonte de qualquer erro e lentidão

manutenção: assegura a redução de custos na manutenção ao organizar de forma clara os componentes do sistema.

evolução do sistema: deve considerar a capacidade de ampliação e modernização do sistema sem que implique na perda de desempenho.

\*Como a arquitetura influencia diretamente a qualidade de um projeto de software.

Existem vários tipos de arquitetura, assim o desenvolvedor deve avaliar os objetivos do projeto para alinhar com aquele que melhor atende a demanda. Acima foram descritos os atributos de qualidade, eles devem ser considerados ao escolher a arquitetura do projeto, pois o impacto causado nesses atributos define todo o funcionamento da aplicação.

---

📝**O que é Integração Contínua?**

Diante da alteração do código do projeto é ativado um sistema de verificação que testa a mudança realizada. Essa prática é chamada de Integração Contínua (CI).

Ou seja, cada parte é testada pelo sistema automatizado assegurando o funcionamento do todo e garantindo a organização do trabalho em equipe. É importante fazer uso dessa prática desde o início, deste modo é possível treinar boas práticas do desenvolvimento de sistema e se preparar para o fluxo do mercado de trabalho que exige colaboração de sistemas já em uso dentro de um time com diversos desenvolvedores com funções distintas..

Além disso, a verificação e testagem de cada etapa da entrega garante que os erros possam ser corrigidos no estágio inicial do projeto e proporcionam maior seguraça ao desenvolvedor iniciante.

Através desse projeto enfatizamos o uso de duas ferramentas complementares:

Barreira de Qualidade e Prevenção de Falhas (ESLint): O processo de yarn lint atua como o principal guardião do repositório. Ele foi integrado às Branch Protection Rules do GitHub como um Status Check obrigatório. Isso significa que a esteira varre o código de toda a equipe em busca de erros de lógica, variáveis não declaradas, tipagens incorretas e falhas estruturais do React/Next.js. Se qualquer anomalia for detectada, a CI barra o Pull Request automaticamente, bloqueando o botão de merge e impedindo que código quebrado infecte a branch main.

Padronização Autônoma e Redução de Atrito (Prettier): O processo do yarn prettier:write age de forma ativa. Em vez de simplesmente rejeitar um código mal formatado (com espaçamentos errados ou classes do Tailwind fora de ordem), a pipeline conserta o código na máquina virtual e faz um commit automático de volta na branch do autor.

\*Passo a passo para realizar a configuração

A configuração da nossa Integração Contínua (CI) foi estruturada de forma modular, dividindo as responsabilidades em dois arquivos YAML distintos dentro do diretório .github/workflows/: o eslint.yml (workflow principal) e o prettier.yml (workflow reutilizável). Essa decisão arquitetural foi tomada para otimizar o processamento em nuvem, garantindo que etapas dependentes só fossem executadas caso a validação primária fosse bem-sucedida.

As principais ações (Actions) e configurações definidas foram:

Gatilhos de Execução (on: push e pull_request para a branch main): Definidos no eslint.yml para garantir que qualquer código submetido à ramificação principal, seja por envio direto (quando permitido) ou via Pull Request, dispare obrigatoriamente a esteira de validação. O prettier.yml utiliza o gatilho on: workflow_call, transformando-o em um script secundário que só pode ser invocado por outro workflow.
Controle de Permissões (permissions: contents: write): Configurado para elevar os privilégios do fluxo, autorizando o bot do GitHub Actions a reescrever arquivos e realizar commits diretamente no repositório.

Checkout do Repositório (actions/checkout@v4): Utilizado em ambos os jobs para clonar o código-fonte da branch atual para dentro da máquina virtual (runner) do GitHub (Ubuntu-latest). No caso do Prettier, foi configurado com fetch-depth: 0 para garantir acesso completo ao histórico do Git necessário para os commits automáticos.
Setup do Ambiente Node.js (actions/setup-node@v4): Ação crucial para provisionar o ambiente Node.js na versão 20. Configurada com o parâmetro cache: 'yarn' para reaproveitar módulos cacheados entre execuções, acelerando o tempo de build.

Instalação de Dependências (yarn install --frozen-lockfile): Garante a instalação exata dos pacotes registrados no yarn.lock, prevenindo que versões divergentes quebrem a aplicação no ambiente de CI.

Encadeamento Condicional (needs: eslint-check e uses:): Definido no final do workflow principal. O script diz ao GitHub que o fluxo do Prettier só deve ser chamado se o job de análise estática do ESLint não relatar nenhum erro, poupando minutos de computação caso o código já esteja estruturalmente quebrado.
Git Auto-Commit (stefanzweifel/git-auto-commit-action@v5): Implementado no workflow do Prettier para capturar os arquivos que foram reformatados em memória e realizar o push (commit automático) de volta para a branch do desenvolvedor com a mensagem "style: aplica formatação automática do Prettier".

## Tecnologias utilizadas

- **Next.js**: para o desenvolvimento de aplicações web modernas, com renderização do lado do servidor e geração de sites estáticos.
- **React**: para a construção de interfaces de usuário interativas e reativas.
- **TypeScript**: para adicionar tipagem estática ao JavaScript, melhorando a robustez e a manutenção do código.
- **Tailwind CSS**: para o estilo e design responsivo.
- **ESLint**: para garantir a qualidade do código e seguir boas práticas de desenvolvimento.
- **Prettier**: para formatação automática do código, mantendo um estilo consistente em todo o projeto.
- **Git**: para controle de versão e colaboração no desenvolvimento do projeto. Usando o Git Conventional Commits para padronizar as mensagens de commit, conforme a alteração e seu escopo dentro do projeto.

📝**Possíveis Usos da API**

O Painel Escolar Digital apresenta potencial de aplicação em escolas públicas e privadas que buscam melhorar a comunicação com as famílias e organizar as informações relacionadas à vida acadêmica dos estudantes.

Na prática, a API poderia ser integrada a sistemas utilizados pelas instituições de ensino para disponibilizar informações sobre notas, frequência, calendário escolar e comunicados institucionais.

Por exemplo, os responsáveis por um estudante poderiam consultar sua frequência e acompanhar informações sobre seu desempenho acadêmico, enquanto professores e coordenadores poderiam utilizar os recursos do sistema para manter registros atualizados e facilitar a comunicação com as famílias.

Essa integração contribuiria para reduzir a fragmentação das informações, diminuir a dependência de processos manuais e proporcionar maior transparência no acompanhamento da trajetória escolar.

Dessa forma, o projeto demonstra como uma solução tecnológica pode contribuir para aproximar a escola da comunidade, apoiar a gestão educacional e facilitar o acesso às informações acadêmicas.

A proposta extensionista está relacionada ao contexto educacional do Cariri cearense, considerando as necessidades de comunicação e integração entre as instituições de ensino e a comunidade escolar.

---

### **Exemplo de uso da API**

Link da documentação da API: https://share.apidog.com/f0fd3feb-0865-4f84-aef4-90464f7523d5

Execute no terminal:

```bash
yarn dev
```

Com isso, a API estará disponível localmente em: http://localhost:3000/api/

### 🔐 Autenticação e Segurança (Headers Obrigatórios)

Todas as requisições para a API passam pela validação do **Firebase App Check** antes de acessar o banco de dados.

| Header                | Tipo     |  Obrigatório   | Descrição                                                                |
| :-------------------- | :------- | :------------: | :----------------------------------------------------------------------- |
| `Content-Type`        | `string` | Sim (POST/PUT) | Deve ser `application/json`.                                             |
| `X-Firebase-AppCheck` | `string` |      Sim       | Token gerado pelo cliente Firebase (ou _Debug Token_ em ambiente local). |

---

### 📌 Endpoints Disponíveis

#### 1. Usuários (`/users` e `/users/[id]`)

##### `GET /users`

Retorna a lista de todos os usuários cadastrados (`parent`, `teacher`, `admin`).

##### `POST /users`

Cria um novo usuário no sistema.

- **Body Parameters (`application/json`):**

| Campo         | Tipo     | Obrigatório | Descrição                                               |
| :------------ | :------- | :---------: | :------------------------------------------------------ |
| `fullName`    | `string` |     Sim     | Nome completo do usuário.                               |
| `email`       | `string` |     Sim     | E-mail institucional ou pessoal único.                  |
| `role`        | `string` |     Sim     | Perfil de acesso: `"parent"`, `"teacher"` ou `"admin"`. |
| `phoneNumber` | `string` |     Não     | Telefone para contato (ex: `"+55 88 99999-0000"`).      |
| `avatarUrl`   | `string` |     Não     | URL da foto de perfil.                                  |

- **Exemplo de Requisição:**

```json
{
  "fullName": "Mariana Costa Silva",
  "email": "mariana.costa@email.com",
  "role": "teacher",
  "phoneNumber": "+55 88 99888-7766"
}
```

- **Resposta (`201 Created`):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "fullName": "Mariana Costa Silva",
  "email": "mariana.costa@email.com",
  "role": "teacher",
  "phoneNumber": "+55 88 99888-7766",
  "createdAt": "2026-12-14T23:30:00.000Z",
  "updatedAt": "2026-12-14T23:30:00.000Z"
}
```

##### `GET /users/[id]` | `PUT /users/[id]` | `DELETE /users/[id]`

Consulta, atualiza ou remove um usuário específico.

- **Path Parameters:**

| Parâmetro | Tipo   | Obrigatório | Descrição                       |
| :-------- | :----- | :---------: | :------------------------------ |
| `id`      | `UUID` |     Sim     | Identificador único do usuário. |

---

#### 2. Turmas Escolares (`/schoolClass` e `/schoolClass/[id]`)

##### `GET /schoolClass`

Lista todas as turmas registradas no ano letivo.

##### `POST /schoolClass`

Cadastra uma nova turma escolar.

- **Body Parameters (`application/json`):**

| Campo          | Tipo     | Obrigatório | Descrição                                           |
| :------------- | :------- | :---------: | :-------------------------------------------------- |
| `name`         | `string` |     Sim     | Nome identificador da turma (ex: `"8º Ano B"`).     |
| `gradeLevel`   | `string` |     Sim     | Série ou nível de ensino (ex: `"8th Grade"`).       |
| `academicYear` | `number` |     Sim     | Ano letivo vigente (ex: `2026`).                    |
| `shift`        | `string` |     Sim     | Turno: `"morning"`, `"afternoon"` ou `"full_time"`. |
| `teacherIds`   | `UUID[]` |     Sim     | Lista de UUIDs dos professores vinculados à turma.  |

- **Exemplo de Requisição:**

```json
{
  "name": "8º Ano B",
  "gradeLevel": "8th Grade",
  "academicYear": 2026,
  "shift": "morning",
  "teacherIds": ["550e8400-e29b-41d4-a716-446655440000"]
}
```

- **Resposta (`201 Created`):**

```json
{
  "id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "name": "8º Ano B",
  "gradeLevel": "8th Grade",
  "academicYear": 2026,
  "shift": "morning",
  "teacherIds": ["550e8400-e29b-41d4-a716-446655440000"]
}
```

##### `GET /schoolClass/[id]` | `PUT /schoolClass/[id]` | `DELETE /schoolClass/[id]`

Consulta, atualiza ou remove uma turma pelo seu `UUID`.

- **Path Parameters:**

| Parâmetro | Tipo   | Obrigatório | Descrição                     |
| :-------- | :----- | :---------: | :---------------------------- |
| `id`      | `UUID` |     Sim     | Identificador único da turma. |

---

#### 3. Pais e Responsáveis (`/parents` e `/parents/[id]`)

##### `GET /parents`

Retorna todos os responsáveis legais cadastrados e seus vínculos com estudantes.

##### `POST /parents`

Cadastra um responsável legal vinculado a um ou mais alunos.

- **Body Parameters (`application/json`):**

| Campo          | Tipo     | Obrigatório | Descrição                                                              |
| :------------- | :------- | :---------: | :--------------------------------------------------------------------- |
| `fullName`     | `string` |     Sim     | Nome completo do responsável.                                          |
| `email`        | `string` |     Sim     | E-mail de acesso ao painel.                                            |
| `studentIds`   | `UUID[]` |     Sim     | Lista de UUIDs dos filhos/dependentes vinculados.                      |
| `relationship` | `string` |     Não     | Grau de parentesco: `"mother"`, `"father"`, `"guardian"` ou `"other"`. |
| `phoneNumber`  | `string` |     Não     | Telefone de contato principal.                                         |

- **Exemplo de Requisição:**

```json
{
  "fullName": "Carlos Eduardo Ferreira",
  "email": "carlos.ferreira@email.com",
  "relationship": "father",
  "phoneNumber": "+55 88 99123-4567",
  "studentIds": ["1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed"]
}
```

- **Resposta (`201 Created`):**

```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "role": "parent",
  "fullName": "Carlos Eduardo Ferreira",
  "email": "carlos.ferreira@email.com",
  "relationship": "father",
  "phoneNumber": "+55 88 99123-4567",
  "studentIds": ["1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed"],
  "createdAt": "2026-12-14T23:35:00.000Z",
  "updatedAt": "2026-12-14T23:35:00.000Z"
}
```

##### `GET /parents/[id]` | `PUT /parents/[id]` | `DELETE /parents/[id]`

Consulta, atualiza os vínculos/dados cadastrais ou remove um responsável específico.

- **Path Parameters:**

| Parâmetro | Tipo   | Obrigatório | Descrição                           |
| :-------- | :----- | :---------: | :---------------------------------- |
| `id`      | `UUID` |     Sim     | Identificador único do responsável. |

---

### ⚠️ Códigos de Status e Tratamento de Erros

| Código HTTP                 | Significado                                                | Exemplo de Retorno JSON                                |
| :-------------------------- | :--------------------------------------------------------- | :----------------------------------------------------- |
| `200 OK`                    | Requisição concluída com sucesso (`GET`, `PUT`, `DELETE`). | `{ "data": { ... } }`                                  |
| `201 Created`               | Recurso criado com sucesso (`POST`).                       | `{ "id": "...", ... }`                                 |
| `400 Bad Request`           | Campos obrigatórios ausentes ou formato inválido.          | `{ "error": "Invalid request payload" }`               |
| `401 Unauthorized`          | Token `X-Firebase-AppCheck` ausente ou inválido.           | `{ "error": "Unauthorized: Invalid App Check token" }` |
| `404 Not Found`             | O `UUID` informado não existe no banco de dados.           | `{ "error": "Resource not found" }`                    |
| `500 Internal Server Error` | Falha interna de comunicação com o Firebase.               | `{ "error": "Internal server error" }`                 |
