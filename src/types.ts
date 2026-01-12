export type AccountType = 'Asset' | 'Liability' | 'Capital' | 'Income' | 'Expense';

export interface Account {
    id: string;
    code: string;
    name: string;
    type: AccountType; // This determines the section color
    acType: string; // e.g., 'GL', 'AR', 'AP'
    balance: number;
    description?: string;
    isActive: boolean;
    children?: Account[];
    level?: number;
    isDraggable?: boolean;
}

export interface CategoryStats {
    type: AccountType;
    totalBalance: number;
    count: number;
}
