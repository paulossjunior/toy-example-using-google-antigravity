# 🎭 Modo Mock - Guia de Uso

## Credenciais de Login

Para testar a aplicação com dados mocados, use:

- **Usuário:** `admin`
- **Senha:** `admin123`

## Como Funciona

O sistema agora possui dois modos de operação:

### 1. Modo Mock (Padrão - Ativado)
- Não precisa do backend rodando
- Dados simulados em memória
- Ideal para testes e desenvolvimento
- Login: admin / admin123

### 2. Modo API Real
- Conecta ao backend em `http://localhost:8002`
- Requer API rodando
- Dados persistentes

## Alternar Entre Modos

Edite o arquivo `app.js` e modifique a configuração:

```javascript
const CONFIG = {
  API_BASE_URL: 'http://localhost:8002',
  TOKEN_KEY: 'auth_token',
  PAGE_SIZE: 25,
  USE_MOCK_DATA: true  // true = Mock | false = API Real
};
```

## Dados Disponíveis no Mock

### Agentes (5 registros)
- Agente Silva, Santos, Oliveira, Costa, Pereira

### Agentes Artificiais (4 registros)
- ChatBot GPT (GPT-4)
- Assistant Claude (Claude-3)
- Bot Gemini (Gemini-Pro)
- AI Helper (LLaMA-2)

### Agentes Humanos (4 registros)
- João Silva, Maria Santos, Pedro Oliveira, Ana Costa

### Responsáveis (3 registros)
- Carlos Mendes, Juliana Lima, Roberto Alves

### Organizações (5 registros)
- Empresa ABC Ltda
- Corporação XYZ S.A.
- Instituto de Pesquisa
- Fundação Educacional
- Tech Solutions Inc

### Unidades Organizacionais (5 registros)
- Departamento de TI
- Recursos Humanos
- Financeiro
- Marketing
- Pesquisa e Desenvolvimento

### Itens de Conhecimento (4 registros)
- Manual do Sistema
- Política de Segurança
- Guia de Onboarding
- Procedimentos Financeiros

### Conversas (3 registros)
- 2 conversas ativas
- 1 conversa encerrada

### Mensagens (4 registros)
- Mensagens de exemplo em conversas

### Editais (4 registros)
- Status: ABERTO, EM_ANDAMENTO, ENCERRADO
- Números: 001/25, 002/25, 003/25, 004/25

## Funcionalidades Testáveis

✅ **Login**
- Tente com credenciais corretas: admin / admin123
- Tente com credenciais incorretas para ver erro

✅ **Dashboard**
- Visualize contadores de entidades

✅ **Listar Entidades**
- Navegue por todas as entidades no menu lateral
- Veja os dados em tabelas

✅ **Criar**
- Clique em "Novo" ou no botão FAB (+)
- Preencha o formulário
- Salve e veja o novo item na lista

✅ **Editar**
- Clique no ícone de editar (lápis)
- Modifique os dados
- Salve e veja as alterações

✅ **Excluir**
- Clique no ícone de excluir (lixeira)
- Confirme a exclusão
- Item removido da lista

✅ **Buscar**
- Digite no campo de busca
- Veja resultados filtrados em tempo real

✅ **Paginar**
- Altere o tamanho da página (10, 25, 50, 100)
- Navegue entre páginas

## Observações Importantes

⚠️ **Dados em Memória**
- Os dados mocados são armazenados apenas na memória
- Ao recarregar a página, os dados voltam ao estado inicial
- Alterações não são persistidas

⚠️ **Simulação de Rede**
- Há um delay de 300ms para simular latência de rede
- Isso torna a experiência mais realista

⚠️ **Token Mock**
- O token de autenticação é simulado
- Armazenado no localStorage como na versão real

## Testando Diferentes Cenários

### Teste de Criação
1. Faça login
2. Selecione "Agentes" no menu
3. Clique em "Novo"
4. Preencha: Nome, Contato, Papel
5. Salve
6. Veja o novo agente na lista

### Teste de Edição
1. Na lista de agentes
2. Clique no ícone de editar do primeiro item
3. Altere o nome
4. Salve
5. Veja a alteração refletida

### Teste de Busca
1. Na lista de agentes
2. Digite "Silva" no campo de busca
3. Veja apenas os resultados com "Silva"

### Teste de Paginação
1. Selecione "10 por página"
2. Navegue entre as páginas
3. Teste os botões anterior/próximo

## Transição para API Real

Quando estiver pronto para usar a API real:

1. Certifique-se de que o backend está rodando em `http://localhost:8002`
2. Edite `app.js` e mude `USE_MOCK_DATA: false`
3. Recarregue a página
4. Use suas credenciais reais do backend

## Troubleshooting

**Problema:** Login não funciona
- **Solução:** Verifique se está usando admin / admin123

**Problema:** Dados não aparecem
- **Solução:** Abra o console do navegador (F12) e verifique erros

**Problema:** Alterações não persistem
- **Solução:** Isso é esperado no modo mock. Use API real para persistência

**Problema:** Erro "MockAPIService is not defined"
- **Solução:** Certifique-se de que `mock-data.js` está sendo carregado antes de `app.js`

## Dicas de Teste

💡 Teste todos os tipos de entidades
💡 Tente criar registros com campos vazios
💡 Teste a responsividade redimensionando a janela
💡 Teste em diferentes navegadores
💡 Abra o console para ver logs de debug
💡 Teste o logout e login novamente

## Próximos Passos

Depois de testar com dados mocados:
1. Configure o backend real
2. Altere `USE_MOCK_DATA` para `false`
3. Teste com dados reais
4. Deploy em produção
