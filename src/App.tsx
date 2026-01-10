import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import { AppLayout } from "./components/Layout/AppLayout";
import { ChartOfAccounts } from "./components/ChartOfAccounts/ChartOfAccounts";

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <AppLayout>
        <ChartOfAccounts />
      </AppLayout>
    </MantineProvider>
  );
}
