// Category definitions with icons and colors
export const CATEGORIES = [
    {
        id: 'iluminacao',
        name: 'Iluminação pública',
        icon: '💡',
        color: '#FFD700',
        description: 'Postes apagados ou com defeito'
    },
    {
        id: 'buracos',
        name: 'Buracos na rua',
        icon: '🕳️',
        color: '#8B4513',
        description: 'Buracos e problemas no asfalto'
    },
    {
        id: 'vazamento',
        name: 'Vazamento de água',
        icon: '💧',
        color: '#1E90FF',
        description: 'Vazamentos e problemas na rede'
    },
    {
        id: 'lixo',
        name: 'Acúmulo de lixo',
        icon: '🗑️',
        color: '#228B22',
        description: 'Lixo acumulado ou descarte irregular'
    },
    {
        id: 'animais',
        name: 'Animais na via',
        icon: '🐕',
        color: '#FF6347',
        description: 'Animais soltos ou abandonados'
    },
    {
        id: 'escolas-postos',
        name: 'Problemas em escolas/postos',
        icon: '🏥',
        color: '#DC143C',
        description: 'Problemas em equipamentos públicos'
    },
    {
        id: 'arborizacao',
        name: 'Arborização e poda',
        icon: '🌳',
        color: '#2E8B57',
        description: 'Árvores caídas ou precisando poda'
    },
    {
        id: 'sinalizacao',
        name: 'Sinalização de trânsito',
        icon: '🚦',
        color: '#FF8C00',
        description: 'Placas danificadas ou semáforos'
    }
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];

// Status definitions
export const STATUS = {
    RECEBIDO: 'recebido',
    ANALISE: 'analise',
    EXECUCAO: 'execucao',
    CONCLUIDO: 'concluido'
} as const;

export type StatusType = typeof STATUS[keyof typeof STATUS];

export const STATUS_LABELS = {
    [STATUS.RECEBIDO]: 'Recebido',
    [STATUS.ANALISE]: 'Em análise',
    [STATUS.EXECUCAO]: 'Em execução',
    [STATUS.CONCLUIDO]: 'Concluído'
};

export const STATUS_COLORS = {
    [STATUS.RECEBIDO]: '#888888',
    [STATUS.ANALISE]: '#1351B4',
    [STATUS.EXECUCAO]: '#FF8C00',
    [STATUS.CONCLUIDO]: '#168821'
};

// Report type
export interface Report {
    id: number;
    user_id?: number;
    category: CategoryId;
    description: string;
    photo?: string;
    latitude: number;
    longitude: number;
    address?: string;
    district?: string;
    status: StatusType;
    created_at: string;
    updated_at: string;
}

// User type
export interface User {
    id: number;
    name: string;
    email?: string;
    phone?: string;
    created_at: string;
}

// Status history type
export interface StatusHistory {
    id: number;
    report_id: number;
    status: StatusType;
    comment?: string;
    changed_at: string;
    changed_by?: string;
}
