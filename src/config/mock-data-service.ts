/**
 * Enhanced Mock Data Service for Production Demo
 * 
 * This service provides realistic mock data for all API endpoints
 * when the application is running in mock mode.
 */

// Type definitions
interface AgenteRead {
    id: number
    nome: string
    contato: string
    papel: string
}

interface OrganizacaoRead {
    id: number
    nome: string
}

interface UnidadeOrganizacionalRead {
    id: number
    nome: string
    telefone: string
    organizacao_responsavel: OrganizacaoRead
    responsavel: AgenteRead
}

interface ConversaRead {
    id: number
    session_id: string
    iniciada_em: string
    encerrada_em: string | null
    ultima_mensagem_em: string
    questionador: AgenteRead
    respondente: AgenteRead
}

interface MensagemRead {
    id: number
    texto: string
    payload: any
    criada_em: string
    conversa: ConversaRead
    autor: AgenteRead
    itensdeconhecimento: any[]
}

interface EditalRead {
    id: number
    nome: string
    numero: string
    status: string
    tags: string[]
    arquivo: any
    metadata: any
    setor_responsavel: UnidadeOrganizacionalRead
}

interface ItemConhecimentoRead {
    id: number
    nome: string
    arquivo: any
    metadata: any
    setor_responsavel: UnidadeOrganizacionalRead
}

// Configuration
const MOCK_DELAY_MS = 100 // Simulate network latency
const ENABLE_MOCK_MODE = import.meta.env.VITE_MOCK_MODE === 'true'

// Helper to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Generate random ID
const generateId = () => Math.floor(Math.random() * 10000) + 1

// Generate random date within last 30 days
const randomDate = (daysAgo: number = 30) => {
    const date = new Date()
    date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo))
    return date.toISOString()
}

/**
 * Mock Data Generators
 */

export const mockAgentes: AgenteRead[] = [
    {
        id: 1,
        nome: 'João Silva',
        contato: 'joao.silva@example.com',
        papel: 'QUESTIONANTE'
    },
    {
        id: 2,
        nome: 'Maria Santos',
        contato: 'maria.santos@example.com',
        papel: 'RESPONDENTE'
    },
    {
        id: 3,
        nome: 'Pedro Oliveira',
        contato: 'pedro.oliveira@example.com',
        papel: 'QUESTIONANTE'
    },
    {
        id: 4,
        nome: 'Ana Costa',
        contato: 'ana.costa@example.com',
        papel: 'RESPONDENTE'
    },
    {
        id: 5,
        nome: 'ChatGPT Assistant',
        contato: 'chatgpt@ai.example.com',
        papel: 'RESPONDENTE'
    }
]

export const mockOrganizacoes: OrganizacaoRead[] = [
    { id: 1, nome: 'Prefeitura Municipal' },
    { id: 2, nome: 'Secretaria de Educação' },
    { id: 3, nome: 'Secretaria de Saúde' }
]

export const mockUnidades: UnidadeOrganizacionalRead[] = [
    {
        id: 1,
        nome: 'Departamento de TI',
        telefone: '(11) 1234-5678',
        organizacao_responsavel: mockOrganizacoes[0],
        responsavel: mockAgentes[1]
    },
    {
        id: 2,
        nome: 'Setor de Atendimento',
        telefone: '(11) 2345-6789',
        organizacao_responsavel: mockOrganizacoes[0],
        responsavel: mockAgentes[3]
    }
]

export const mockConversas: ConversaRead[] = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    session_id: `session-${i + 1}`,
    iniciada_em: randomDate(30),
    encerrada_em: i % 3 === 0 ? randomDate(25) : null,
    ultima_mensagem_em: randomDate(20),
    questionador: mockAgentes[i % 3],
    respondente: mockAgentes[(i % 2) + 1]
}))

export const mockMensagens: MensagemRead[] = Array.from({ length: 200 }, (_, i) => ({
    id: i + 1,
    texto: `Esta é uma mensagem de exemplo número ${i + 1}. Contém informações relevantes sobre o assunto em questão.`,
    payload: { metadata: `data-${i}` },
    criada_em: randomDate(30),
    conversa: mockConversas[i % 50],
    autor: mockAgentes[i % 5],
    itensdeconhecimento: []
}))

export const mockEditais: EditalRead[] = [
    {
        id: 1,
        nome: 'Edital de Licitação 001/2024',
        numero: '001/2024',
        status: 'ABERTO',
        tags: ['licitação', 'obras'],
        arquivo: null,
        metadata: {},
        setor_responsavel: mockUnidades[0]
    },
    {
        id: 2,
        nome: 'Edital de Concurso Público 002/2024',
        numero: '002/2024',
        status: 'EM_ANDAMENTO',
        tags: ['concurso', 'educação'],
        arquivo: null,
        metadata: {},
        setor_responsavel: mockUnidades[1]
    }
]

export const mockItensConhecimento: ItemConhecimentoRead[] = [
    {
        id: 1,
        nome: 'Manual de Procedimentos',
        arquivo: null,
        metadata: { tipo: 'manual', versao: '1.0' },
        setor_responsavel: mockUnidades[0]
    },
    {
        id: 2,
        nome: 'FAQ - Perguntas Frequentes',
        arquivo: null,
        metadata: { tipo: 'faq', categoria: 'geral' },
        setor_responsavel: mockUnidades[1]
    }
]

/**
 * Mock Dashboard Data
 */
export const mockDashboardData = {
    kpis: [
        {
            id: 'total-conversations',
            title: 'Total de Conversas',
            value: mockConversas.length,
            trend: 'up' as const,
            change: 12.5
        },
        {
            id: 'active-conversations',
            title: 'Conversas Ativas',
            value: mockConversas.filter(c => !c.encerrada_em).length,
            trend: 'up' as const,
            change: 8.3
        },
        {
            id: 'total-messages',
            title: 'Total de Mensagens',
            value: mockMensagens.length,
            trend: 'up' as const,
            change: 15.7
        },
        {
            id: 'avg-response-time',
            title: 'Tempo Médio de Resposta',
            value: 45,
            trend: 'down' as const,
            change: -5.2
        }
    ],
    charts: [
        {
            id: 'conversations-over-time',
            type: 'line' as const,
            title: 'Conversas ao Longo do Tempo',
            data: [10, 15, 12, 18, 22, 25, 30],
            labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
        },
        {
            id: 'messages-by-hour',
            type: 'bar' as const,
            title: 'Mensagens por Hora',
            data: [5, 8, 12, 15, 20, 25, 22, 18, 15, 12, 10, 8],
            labels: ['8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h', '19h']
        },
        {
            id: 'agent-distribution',
            type: 'pie' as const,
            title: 'Distribuição de Agentes',
            data: [60, 40],
            labels: ['Humanos', 'Artificiais']
        }
    ],
    lastUpdated: new Date().toISOString()
}

/**
 * Mock API Service
 */
class MockApiService {
    async get(url: string, params?: any) {
        await delay(MOCK_DELAY_MS)

        // Parse URL and return appropriate mock data
        if (url.includes('/core/agente')) {
            return this.paginateResults(mockAgentes, params)
        }

        if (url.includes('/discussao/conversa')) {
            let filtered = [...mockConversas]

            // Apply date filters
            if (params?.iniciada_em__gte) {
                filtered = filtered.filter(c => new Date(c.iniciada_em) >= new Date(params.iniciada_em__gte))
            }
            if (params?.iniciada_em__lte) {
                filtered = filtered.filter(c => new Date(c.iniciada_em) <= new Date(params.iniciada_em__lte))
            }
            if (params?.encerrada_em__isnull === 'true') {
                filtered = filtered.filter(c => c.encerrada_em === null)
            }

            return this.paginateResults(filtered, params)
        }

        if (url.includes('/discussao/mensagem')) {
            return this.paginateResults(mockMensagens, params)
        }

        if (url.includes('/core/organizacao')) {
            return this.paginateResults(mockOrganizacoes, params)
        }

        if (url.includes('/core/unidadeorganizacional')) {
            return this.paginateResults(mockUnidades, params)
        }

        if (url.includes('/edital/edital')) {
            return this.paginateResults(mockEditais, params)
        }

        if (url.includes('/core/itemconhecimento')) {
            return this.paginateResults(mockItensConhecimento, params)
        }

        if (url.includes('/dashboard')) {
            return { data: mockDashboardData }
        }

        throw new Error(`Mock endpoint not implemented: ${url}`)
    }

    async post(_url: string, data: any) {
        await delay(MOCK_DELAY_MS)

        // Simulate creating a new resource
        const newItem = {
            id: generateId(),
            ...data,
            criada_em: new Date().toISOString()
        }

        return { data: newItem }
    }

    async put(_url: string, data: any) {
        await delay(MOCK_DELAY_MS)

        // Simulate updating a resource
        return { data: { ...data, atualizada_em: new Date().toISOString() } }
    }

    async patch(url: string, data: any) {
        return this.put(url, data)
    }

    async delete(_url: string) {
        await delay(MOCK_DELAY_MS)

        // Simulate deletion
        return { data: null, status: 204 }
    }

    private paginateResults(data: any[], params?: any) {
        const page = parseInt(params?.page || '1')
        const pageSize = parseInt(params?.page_size || '10')
        const start = (page - 1) * pageSize
        const end = start + pageSize

        const results = data.slice(start, end)

        return {
            data: {
                count: data.length,
                next: end < data.length ? `?page=${page + 1}` : null,
                previous: page > 1 ? `?page=${page - 1}` : null,
                results
            }
        }
    }
}

export const mockApiService = new MockApiService()

/**
 * Check if mock mode is enabled
 */
export const isMockMode = () => ENABLE_MOCK_MODE

/**
 * Get mock credentials for demo
 */
export const getMockCredentials = () => ({
    username: 'demo',
    password: 'demo123',
    token: 'mock-token-' + Date.now()
})
