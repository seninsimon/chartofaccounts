import { Table, Text, Box, ActionIcon, rem } from "@mantine/core";
import { IconChevronRight, IconChevronDown } from "@tabler/icons-react";
import type { Account } from "../../types";
import { useState } from "react";

interface RecursiveRowProps {
  account: Account;
  level: number;
  getRowColor: (type: string, level: number) => string;
}

export function RecursiveRow({
  account,
  level,
  getRowColor,
}: RecursiveRowProps) {
  const [opened, setOpened] = useState(true); // Default to expanded as in image
  const hasChildren = account.children && account.children.length > 0;

  const rowBgColor = getRowColor(account.type, level);

  const isRoot = level === 0;

  // Font styles
  const textColor = isRoot ? "black" : "#005398"; // Deep blue for accounts, black for roots
  const fontWeight = isRoot || hasChildren ? 600 : 400;

  return (
    <>
      <Table.Tr bg={rowBgColor} style={{ borderBottom: "1px solid #dee2e6" }}>
        <Table.Td style={{ paddingLeft: rem(level * 20 + 10) }}>
          <Box style={{ display: "flex", alignItems: "center" }}>
            {hasChildren && (
              <ActionIcon
                variant="transparent"
                size="sm"
                onClick={() => setOpened((o) => !o)}
                color="dark"
                mr={5}
              >
                {opened ? (
                  <IconChevronDown size={14} />
                ) : (
                  <IconChevronRight size={14} />
                )}
              </ActionIcon>
            )}
            {!hasChildren && <Box w={24} />}
            <Text
              fw={fontWeight}
              c={textColor}
              size="sm"
              style={{ textTransform: isRoot ? "uppercase" : "none" }}
            >
              {account.name}
            </Text>
          </Box>
        </Table.Td>
        <Table.Td>
          <Text size="sm" c="dimmed" ta="center">
            {account.code}
          </Text>
        </Table.Td>
        <Table.Td>
          <Text size="sm" c="dimmed" ta="center">
            {account.acType}
          </Text>
        </Table.Td>
      </Table.Tr>

      {hasChildren && (
        <>
          
          {opened &&
            account.children!.map((child) => (
              <RecursiveRow
                key={child.id}
                account={child}
                level={level + 1}
                getRowColor={getRowColor}
              />
            ))}
        </>
      )}
    </>
  );
}
