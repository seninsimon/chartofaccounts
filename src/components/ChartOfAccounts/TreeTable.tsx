import { Table, Card, ScrollArea } from "@mantine/core";
import type { Account } from "../../types";
import { RecursiveRow } from "./RecursiveRow";

interface TreeTableProps {
  data: Account[];
}

export function TreeTable({ data }: TreeTableProps) {
  const getRowColor = (type: string, level: number) => {
    // Colors matched approximately to images
    // Level 0 gets the strong color, children get lighter or white?
    // In the image, it seems the whole section has a stripe or tint.
    // Let's try giving a subtle tint to everything based on root type.

    if (level === 0) {
      switch (type) {
        case "Asset":
          return "#E0F7FA"; // Cyan-50    
        case "Liability":
          return "#FFEBEE"; // Red-50
        case "Capital":
          return "#E3F2FD"; // Blue-50
        case "Income":
          return "#FFFDE7"; // Yellow-50
        case "Expense":
          return "#F3E5F5"; // Purple-50
        default:
          return "white";
      }
    }
    return "white"; // Keep children white for contrast or could use very light tint
  };

  return (
    <Card shadow="sm" padding={0} radius="md" withBorder>
      <ScrollArea>
        <Table verticalSpacing="xs" withRowBorders highlightOnHover>
          <Table.Thead bg="gray.1">
            <Table.Tr>
              <Table.Th w="60%">Accounts</Table.Th>
              <Table.Th w="20%" style={{ textAlign: "center" }}>
                A/C Code
              </Table.Th>
              <Table.Th w="20%" style={{ textAlign: "center" }}>
                A/C Type
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {data.map((account) => (
              <RecursiveRow
                key={account.id}
                account={account}
                level={0}
                getRowColor={getRowColor}
              />
            ))}
          </Table.Tbody>
        </Table>
      </ScrollArea>
    </Card>
  );
}
