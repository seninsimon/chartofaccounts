import {
  Container,
  Text,
  Group,
  Paper,
  ThemeIcon,
  Button,
} from "@mantine/core";
import { useState } from "react";
import {
  IconBuildingBank,
  IconArrowDownRight,
  IconScale,
  IconArrowUpRight,
  IconBriefcase,
  IconFileTypePdf,
} from "@tabler/icons-react";
import { mockAccounts } from "../../mockData";
import { TreeTable } from "./TreeTable";
import type { Account } from "../../types";

export function ChartOfAccounts() {
  const [accounts, setAccounts] = useState<Account[]>(mockAccounts);

  const categories = [
    { type: "Asset", icon: IconBuildingBank, color: "teal", label: "Assets" },
    {
      type: "Liability",
      icon: IconArrowDownRight,
      color: "red",
      label: "Liabilities",
    },
    { type: "Capital", icon: IconScale, color: "blue", label: "Capital" },
    { type: "Income", icon: IconArrowUpRight, color: "green", label: "Income" },
    {
      type: "Expense",
      icon: IconBriefcase,
      color: "orange",
      label: "Expenses",
    },
  ];

  return (
    <Container fluid p="md">
      <Group justify="space-between" mb="lg">
        {/* <div>
          <Title order={2}>Chart of Accounts</Title>
          <Text c="dimmed">Financial Structure & Hierarchy</Text>
        </div> */}
        <Group>
          <Button variant="outline" leftSection={<IconFileTypePdf size={16} />}>
            Export PDF
          </Button>
          <Button>Add New Account</Button>
        </Group>
      </Group>

      {/* Summary Cards - Optional but good for "Modern" feel */}
      <Group grow mb="lg">
        {categories.map((cat) => (
          <Paper key={cat.type} withBorder p="sm" radius="md" shadow="xs">
            <Group justify="space-between">
              <Text size="sm" fw={500} c="dimmed">
                {cat.label}
              </Text>
              <ThemeIcon color={cat.color} variant="light" size="sm">
                <cat.icon size="0.8rem" />
              </ThemeIcon>
            </Group>
            <Text fw={700} size="lg" mt="xs">
              $0.00
            </Text>
          </Paper>
        ))}
      </Group>

      <TreeTable data={accounts} onDataChange={setAccounts} />
    </Container>
  );
}
