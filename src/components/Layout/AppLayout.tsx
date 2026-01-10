import { AppShell, Burger, Group, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
// import { IconCoin } from "@tabler/icons-react"; // Example icons

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  // const theme = useMantineTheme();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 200,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          {/* <IconCoin size={30} color={theme.colors.blue[6]} /> */}
          <Text size="xl" fw={700} c="blue.8">
            Olivia
          </Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {/* Navigation Items */}
        <Group mb="md">
          <Text fw={300} size="sm" c="dimmed">
            Menu
          </Text>
        </Group>

        {/* Mock Navigation Links */}
        <Group gap="xs">
          <Text>Chart of Accounts</Text>
        </Group>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
