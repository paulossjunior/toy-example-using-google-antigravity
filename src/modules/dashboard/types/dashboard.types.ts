export interface DashboardData {
    kpis: KPI[]
    charts: ChartData[]
    lastUpdated: string
}

export interface KPI {
    id: string
    title: string
    value: number
    trend: 'up' | 'down' | 'stable'
    change: number
    icon?: string
}

export interface ChartData {
    id: string
    title: string
    type: 'line' | 'bar' | 'pie'
    data: any[]
}
