import type { Account } from './types';

export const mockAccounts: Account[] = [
    {
        id: 'asset_root',
        code: '',
        name: 'ASSETS',
        type: 'Asset',
        acType: '',
        balance: 0,
        isActive: true,
        isDraggable: false,
        children: [
            {
                id: 'fixed_assets',
                code: '',
                name: 'FIXED ASSETS',
                type: 'Asset',
                acType: '',
                balance: 0,
                isActive: true,
                children: [
                    {
                        id: 'fixed_assets_cost',
                        code: '',
                        name: 'FIXED ASSETS COST',
                        type: 'Asset',
                        acType: '',
                        balance: 0,
                        isActive: true,
                        children: [
                            { id: '1001', code: '1001', name: 'FIXED ASSET COST - COMPUTER EQUIPMENTS', type: 'Asset', acType: 'GL', balance: 0, isActive: true },
                            { id: '1002', code: '1002', name: 'FIXED ASSET COST - FURNITURE & FIXTURES', type: 'Asset', acType: 'GL', balance: 0, isActive: true },
                            { id: '1003', code: '1003', name: 'FIXED ASSET COST - OFFICE EQUIPMENTS', type: 'Asset', acType: 'GL', balance: 0, isActive: true },
                            { id: '1004', code: '1004', name: 'FIXED ASSET COST - BUILDING OFFICE', type: 'Asset', acType: 'GL', balance: 0, isActive: true },
                        ]
                    },
                    {
                        id: 'accumulated_depreciation',
                        code: '',
                        name: 'ACCUMULATED DEPRECIATION',
                        type: 'Asset',
                        acType: '',
                        balance: 0,
                        isActive: true,
                        children: []
                    }
                ]
            },
            {
                id: 'current_assets',
                code: '',
                name: 'CURRENT ASSETS',
                type: 'Asset',
                acType: '',
                balance: 0,
                isActive: true,
                children: [
                    {
                        id: 'cash_bank',
                        code: '',
                        name: 'CASH & BANK BALANCES',
                        type: 'Asset',
                        acType: '',
                        balance: 0,
                        isActive: true,
                        children: [
                            { id: 'cash_hand', code: '', name: 'CASH ON HAND', type: 'Asset', acType: '', balance: 0, isActive: true, children: [] },
                            { id: 'bank_balances', code: '', name: 'BANK BALANCES CURRENT A/C', type: 'Asset', acType: '', balance: 0, isActive: true, children: [] }
                        ]
                    },
                    {
                        id: 'trade_debtors',
                        code: '',
                        name: 'TRADE DEBTORS',
                        type: 'Asset',
                        acType: '',
                        balance: 0,
                        isActive: true,
                        children: [
                            { id: 'ar', code: 'AR', name: 'ACCOUNT RECEIVABLE', type: 'Asset', isDraggable: false, acType: 'AR', balance: 0, isActive: true },
                            { id: '1811', code: '1811', name: 'INTERCOMPANY CONTROL ACCOUNT - TRADING', type: 'Asset', acType: 'GL', balance: 0, isActive: true },
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'liabilities_root',
        code: '',
        name: 'LIABILITIES',
        type: 'Liability',
        acType: '',
        balance: 0,
        isActive: true,
        isDraggable: false,
        children: [
            {
                id: 'current_liabilities',
                code: '',
                name: 'CURRENT LIABILITIES',
                type: 'Liability',
                acType: '',
                balance: 0,
                isActive: true,
                children: [
                    { id: 'duties_taxes', code: '', name: 'DUTIES AND TAXES', type: 'Liability', acType: '', balance: 0, isActive: true, children: [] },
                    { id: 'creditors', code: '', name: 'CREDITORS', type: 'Liability', acType: '', balance: 0, isActive: true, children: [] }
                ]
            }
        ]
    },
    {
        id: 'capital_root',
        code: '',
        name: 'CAPITAL & RESERVES',
        type: 'Capital',
        acType: '',
        balance: 0,
        isActive: true,
        isDraggable: false,
        children: [
            { id: 'partners_capital', code: '', name: 'PARTNER\'S CAPITAL ACCOUNT', type: 'Capital', acType: '', balance: 0, isActive: true, children: [] },
            { id: 'retained_earnings', code: '', name: 'RETAINED EARNINGS', type: 'Capital', acType: '', balance: 0, isActive: true, children: [] }
        ]
    },
    {
        id: 'income_root',
        code: '',
        name: 'INCOME',
        type: 'Income',
        acType: '',
        balance: 0,
        isActive: true,
        isDraggable: false,
        children: []
    },
    {
        id: 'expenses_root',
        code: '',
        name: 'EXPENSES',
        type: 'Expense',
        acType: '',
        balance: 0,
        isActive: true,
        isDraggable: false,
        children: []
    }
];
