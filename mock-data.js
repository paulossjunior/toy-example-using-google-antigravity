// ============================================
// Mock Data for Development/Testing
// ============================================

const MOCK_DATA = {
    // Mock user for login
    user: {
        username: 'admin',
        password: 'admin123',
        token: 'mock-token-12345'
    },

    // Mock Agentes
    agente: [
        { id: 1, nome: 'Agente Silva', contato: 'silva@email.com', papel: 'QUESTIONANTE' },
        { id: 2, nome: 'Agente Santos', contato: 'santos@email.com', papel: 'RESPONDENTE' },
        { id: 3, nome: 'Agente Oliveira', contato: 'oliveira@email.com', papel: 'QUESTIONANTE' },
        { id: 4, nome: 'Agente Costa', contato: 'costa@email.com', papel: 'RESPONDENTE' },
        { id: 5, nome: 'Agente Pereira', contato: 'pereira@email.com', papel: 'QUESTIONANTE' }
    ],

    // Mock Agentes Artificiais
    artificial: [
        { id: 1, nome: 'ChatBot GPT', contato: 'chatbot@ai.com', papel: 'RESPONDENTE', modelo: 'GPT-4' },
        { id: 2, nome: 'Assistant Claude', contato: 'claude@ai.com', papel: 'RESPONDENTE', modelo: 'Claude-3' },
        { id: 3, nome: 'Bot Gemini', contato: 'gemini@ai.com', papel: 'RESPONDENTE', modelo: 'Gemini-Pro' },
        { id: 4, nome: 'AI Helper', contato: 'helper@ai.com', papel: 'RESPONDENTE', modelo: 'LLaMA-2' }
    ],

    // Mock Agentes Humanos
    humano: [
        { id: 1, nome: 'João Silva', contato: 'joao@empresa.com', papel: 'QUESTIONANTE' },
        { id: 2, nome: 'Maria Santos', contato: 'maria@empresa.com', papel: 'RESPONDENTE' },
        { id: 3, nome: 'Pedro Oliveira', contato: 'pedro@empresa.com', papel: 'QUESTIONANTE' },
        { id: 4, nome: 'Ana Costa', contato: 'ana@empresa.com', papel: 'RESPONDENTE' }
    ],

    // Mock Responsáveis
    responsavel: [
        { id: 1, nome: 'Carlos Mendes', contato: 'carlos@empresa.com', papel: 'RESPONDENTE' },
        { id: 2, nome: 'Juliana Lima', contato: 'juliana@empresa.com', papel: 'RESPONDENTE' },
        { id: 3, nome: 'Roberto Alves', contato: 'roberto@empresa.com', papel: 'RESPONDENTE' }
    ],

    // Mock Organizações
    organizacao: [
        { id: 1, nome: 'Empresa ABC Ltda' },
        { id: 2, nome: 'Corporação XYZ S.A.' },
        { id: 3, nome: 'Instituto de Pesquisa' },
        { id: 4, nome: 'Fundação Educacional' },
        { id: 5, nome: 'Tech Solutions Inc' }
    ],

    // Mock Unidades Organizacionais
    unidadeorganizacional: [
        { id: 1, nome: 'Departamento de TI', telefone: '(11) 1234-5678', organizacao_responsavel: 1, responsavel: '1' },
        { id: 2, nome: 'Recursos Humanos', telefone: '(11) 2345-6789', organizacao_responsavel: 1, responsavel: '2' },
        { id: 3, nome: 'Financeiro', telefone: '(11) 3456-7890', organizacao_responsavel: 2, responsavel: '3' },
        { id: 4, nome: 'Marketing', telefone: '(11) 4567-8901', organizacao_responsavel: 2, responsavel: '1' },
        { id: 5, nome: 'Pesquisa e Desenvolvimento', telefone: '(11) 5678-9012', organizacao_responsavel: 3, responsavel: '2' }
    ],

    // Mock Itens de Conhecimento
    itemconhecimento: [
        { id: 1, nome: 'Manual do Sistema', metadata: { tipo: 'documento', versao: '1.0' }, setor_responsavel: 1 },
        { id: 2, nome: 'Política de Segurança', metadata: { tipo: 'politica', versao: '2.1' }, setor_responsavel: 1 },
        { id: 3, nome: 'Guia de Onboarding', metadata: { tipo: 'guia', versao: '1.5' }, setor_responsavel: 2 },
        { id: 4, nome: 'Procedimentos Financeiros', metadata: { tipo: 'procedimento', versao: '3.0' }, setor_responsavel: 3 }
    ],

    // Mock Conversas
    conversa: [
        {
            id: 1,
            session_id: 'sess-001',
            iniciada_em: '2025-11-19T10:00:00',
            encerrada_em: null,
            ultima_mensagem_em: '2025-11-19T10:15:00',
            questionador: '1',
            respondente: 1
        },
        {
            id: 2,
            session_id: 'sess-002',
            iniciada_em: '2025-11-19T11:00:00',
            encerrada_em: '2025-11-19T11:30:00',
            ultima_mensagem_em: '2025-11-19T11:30:00',
            questionador: '2',
            respondente: 2
        },
        {
            id: 3,
            session_id: 'sess-003',
            iniciada_em: '2025-11-19T14:00:00',
            encerrada_em: null,
            ultima_mensagem_em: '2025-11-19T14:45:00',
            questionador: '3',
            respondente: 1
        }
    ],

    // Mock Mensagens
    mensagem: [
        {
            id: 1,
            texto: 'Olá, preciso de ajuda com o sistema',
            payload: { tipo: 'pergunta' },
            criada_em: '2025-11-19T10:00:00',
            conversa: 1,
            autor: 1
        },
        {
            id: 2,
            texto: 'Claro! Como posso ajudar?',
            payload: { tipo: 'resposta' },
            criada_em: '2025-11-19T10:01:00',
            conversa: 1,
            autor: 2
        },
        {
            id: 3,
            texto: 'Como faço para resetar minha senha?',
            payload: { tipo: 'pergunta' },
            criada_em: '2025-11-19T10:02:00',
            conversa: 1,
            autor: 1
        },
        {
            id: 4,
            texto: 'Você pode resetar sua senha através do menu de configurações',
            payload: { tipo: 'resposta' },
            criada_em: '2025-11-19T10:15:00',
            conversa: 1,
            autor: 2
        }
    ],

    // Mock Editais
    edital: [
        {
            id: 1,
            nome: 'Edital de Licitação - Equipamentos de TI',
            numero: '001/25',
            status: 'ABERTO',
            metadata: { valor: 'R$ 100.000,00', prazo: '30 dias' },
            setor_responsavel: 1
        },
        {
            id: 2,
            nome: 'Edital de Concurso Público',
            numero: '002/25',
            status: 'EM_ANDAMENTO',
            metadata: { vagas: 50, area: 'Tecnologia' },
            setor_responsavel: 2
        },
        {
            id: 3,
            nome: 'Edital de Prestação de Serviços',
            numero: '003/25',
            status: 'ENCERRADO',
            metadata: { valor: 'R$ 50.000,00', prazo: '60 dias' },
            setor_responsavel: 3
        },
        {
            id: 4,
            nome: 'Edital de Pesquisa e Desenvolvimento',
            numero: '004/25',
            status: 'ABERTO',
            metadata: { valor: 'R$ 200.000,00', prazo: '90 dias' },
            setor_responsavel: 5
        }
    ]
};

// ============================================
// Mock API Service
// ============================================

class MockAPIService {
    constructor() {
        this.token = localStorage.getItem('auth_token');
        this.data = JSON.parse(JSON.stringify(MOCK_DATA)); // Deep clone
        this.nextIds = {};

        // Initialize next IDs
        Object.keys(this.data).forEach(entity => {
            if (Array.isArray(this.data[entity])) {
                const maxId = Math.max(...this.data[entity].map(item => item.id || 0), 0);
                this.nextIds[entity] = maxId + 1;
            }
        });
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('auth_token', token);
    }

    clearToken() {
        this.token = null;
        localStorage.removeItem('auth_token');
    }

    // Simulate network delay
    async delay(ms = 300) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async login(username, password) {
        await this.delay();

        if (username === MOCK_DATA.user.username && password === MOCK_DATA.user.password) {
            this.setToken(MOCK_DATA.user.token);
            return { token: MOCK_DATA.user.token };
        }

        throw new Error('Credenciais inválidas. Use: admin / admin123');
    }

    async list(entity, params = {}) {
        await this.delay();

        if (!this.token) {
            throw new Error('Não autorizado');
        }

        let items = [...this.data[entity]] || [];

        // Search filter
        if (params.search) {
            const searchLower = params.search.toLowerCase();
            items = items.filter(item =>
                Object.values(item).some(value =>
                    String(value).toLowerCase().includes(searchLower)
                )
            );
        }

        // Pagination
        const page = parseInt(params.page) || 1;
        const pageSize = parseInt(params.page_size) || 25;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        return {
            count: items.length,
            next: end < items.length ? `?page=${page + 1}` : null,
            previous: page > 1 ? `?page=${page - 1}` : null,
            results: items.slice(start, end)
        };
    }

    async get(entity, id) {
        await this.delay();

        if (!this.token) {
            throw new Error('Não autorizado');
        }

        const item = this.data[entity].find(item => item.id === parseInt(id));

        if (!item) {
            throw new Error('Item não encontrado');
        }

        return item;
    }

    async create(entity, data) {
        await this.delay();

        if (!this.token) {
            throw new Error('Não autorizado');
        }

        const newItem = {
            id: this.nextIds[entity]++,
            ...data
        };

        this.data[entity].push(newItem);
        return newItem;
    }

    async update(entity, id, data) {
        await this.delay();

        if (!this.token) {
            throw new Error('Não autorizado');
        }

        const index = this.data[entity].findIndex(item => item.id === parseInt(id));

        if (index === -1) {
            throw new Error('Item não encontrado');
        }

        this.data[entity][index] = {
            ...this.data[entity][index],
            ...data,
            id: parseInt(id)
        };

        return this.data[entity][index];
    }

    async delete(entity, id) {
        await this.delay();

        if (!this.token) {
            throw new Error('Não autorizado');
        }

        const index = this.data[entity].findIndex(item => item.id === parseInt(id));

        if (index === -1) {
            throw new Error('Item não encontrado');
        }

        this.data[entity].splice(index, 1);
        return null;
    }

    // Discussao endpoints
    async listDiscussao(entity, params = {}) {
        return this.list(entity, params);
    }

    async getDiscussao(entity, id) {
        return this.get(entity, id);
    }

    async createDiscussao(entity, data) {
        return this.create(entity, data);
    }

    async updateDiscussao(entity, id, data) {
        return this.update(entity, id, data);
    }

    async deleteDiscussao(entity, id) {
        return this.delete(entity, id);
    }

    // Edital endpoints
    async listEdital(params = {}) {
        return this.list('edital', params);
    }

    async getEdital(id) {
        return this.get('edital', id);
    }

    async createEdital(data) {
        return this.create('edital', data);
    }

    async updateEdital(id, data) {
        return this.update('edital', id, data);
    }

    async deleteEdital(id) {
        return this.delete('edital', id);
    }
}
