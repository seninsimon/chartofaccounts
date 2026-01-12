import type { Account } from '../types';

export interface FlattenedAccount {
    id: string;
    parentId: string | null;
    depth: number;
    account: Account;
    collapsed: boolean;
}

/**
 * Flattens a nested tree structure into a flat array for dnd-kit
 */
export function flattenTree(
    accounts: Account[],
    parentId: string | null = null,
    depth: number = 0,
    collapsedIds: Set<string> = new Set()
): FlattenedAccount[] {
    const result: FlattenedAccount[] = [];

    for (const account of accounts) {
        const isCollapsed = collapsedIds.has(account.id);
        result.push({
            id: account.id,
            parentId,
            depth,
            account,
            collapsed: isCollapsed,
        });

        // Only include children if parent is not collapsed
        if (account.children && account.children.length > 0 && !isCollapsed) {
            result.push(
                ...flattenTree(account.children, account.id, depth + 1, collapsedIds)
            );
        }
    }

    return result;
}

/**
 * Finds an account by ID in a nested tree structure
 */
export function findAccountById(
    accounts: Account[],
    id: string
): Account | null {
    for (const account of accounts) {
        if (account.id === id) {
            return account;
        }
        if (account.children && account.children.length > 0) {
            const found = findAccountById(account.children, id);
            if (found) return found;
        }
    }
    return null;
}

/**
 * Finds the parent of an account by the account's ID
 */
export function findParentAccount(
    accounts: Account[],
    id: string,
    parent: Account | null = null
): Account | null {
    for (const account of accounts) {
        if (account.id === id) {
            return parent;
        }
        if (account.children && account.children.length > 0) {
            const found = findParentAccount(account.children, id, account);
            if (found !== null) return found;
        }
    }
    return null;
}

/**
 * Deep clones the account tree
 */
export function cloneTree(accounts: Account[]): Account[] {
    return accounts.map((account) => ({
        ...account,
        children: account.children ? cloneTree(account.children) : undefined,
    }));
}

/**
 * Removes an account from the tree by ID
 */
export function removeAccountById(accounts: Account[], id: string): Account[] {
    return accounts
        .filter((account) => account.id !== id)
        .map((account) => ({
            ...account,
            children: account.children
                ? removeAccountById(account.children, id)
                : undefined,
        }));
}

/**
 * Inserts an account as a child of the target parent
 */
export function insertAccountAsChild(
    accounts: Account[],
    parentId: string,
    accountToInsert: Account,
    position: number = -1
): Account[] {
    return accounts.map((account) => {
        if (account.id === parentId) {
            const children = account.children ? [...account.children] : [];
            if (position === -1 || position >= children.length) {
                children.push(accountToInsert);
            } else {
                children.splice(position, 0, accountToInsert);
            }
            return { ...account, children };
        }
        if (account.children) {
            return {
                ...account,
                children: insertAccountAsChild(
                    account.children,
                    parentId,
                    accountToInsert,
                    position
                ),
            };
        }
        return account;
    });
}

/**
 * Get the index of an account within its parent's children array
 */
export function getAccountIndex(accounts: Account[], id: string): number {
    return accounts.findIndex((account) => account.id === id);
}

/**
 * Gets all descendant IDs of an account (for collapsing/expanding)
 */
export function getDescendantIds(account: Account): string[] {
    const ids: string[] = [];
    if (account.children) {
        for (const child of account.children) {
            ids.push(child.id);
            ids.push(...getDescendantIds(child));
        }
    }
    return ids;
}

/**
 * Moves an account to a new position in the tree
 * @param accounts - The current tree
 * @param activeId - The ID of the account being dragged
 * @param overId - The ID of the account being dropped onto
 * @param dropPosition - 'before', 'after', or 'inside'
 */
export function moveAccount(
    accounts: Account[],
    activeId: string,
    overId: string,
    dropPosition: 'before' | 'after' | 'inside'
): Account[] {
    // Don't allow moving to self
    if (activeId === overId) return accounts;

    // Find the account being moved
    const accountToMove = findAccountById(accounts, activeId);
    if (!accountToMove) return accounts;

    // Don't allow dropping a parent into its own children
    const descendantIds = getDescendantIds(accountToMove);
    if (descendantIds.includes(overId)) return accounts;

    // Clone the tree to avoid mutations
    let newTree = cloneTree(accounts);

    // Remove the account from its current position
    newTree = removeAccountById(newTree, activeId);

    // Find the target account and its parent
    const targetAccount = findAccountById(newTree, overId);
    if (!targetAccount) return accounts;

    const targetParent = findParentAccount(newTree, overId);

    if (dropPosition === 'inside') {
        // Insert as a child of the target
        newTree = insertAccountAsChild(newTree, overId, accountToMove);
    } else {
        // Insert as a sibling (before/after)
        if (targetParent) {
            const siblings = targetParent.children || [];
            const targetIndex = getAccountIndex(siblings, overId);
            const insertIndex = dropPosition === 'after' ? targetIndex + 1 : targetIndex;
            newTree = insertAccountAsChild(newTree, targetParent.id, accountToMove, insertIndex);
        } else {
            // Target is at root level
            const targetIndex = getAccountIndex(newTree, overId);
            const insertIndex = dropPosition === 'after' ? targetIndex + 1 : targetIndex;
            newTree.splice(insertIndex, 0, accountToMove);
        }
    }

    return newTree;
}
