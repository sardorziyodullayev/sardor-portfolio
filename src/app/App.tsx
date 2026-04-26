import '@mantine/core/styles.css';
import '@app/styles/globals.css';

import { MantineProvider } from '@mantine/core';
import { theme } from '@app/theme';
import { HomePage } from '@pages/home/ui/HomePage';
import { CustomCursor } from '@shared/ui/CustomCursor';
import { ScrollProgress } from '@shared/ui/ScrollProgress';
import { LanguageProvider } from '@shared/lib/i18n';

export default function App() {
  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      <LanguageProvider>
        <ScrollProgress />
        <CustomCursor />
        <HomePage />
      </LanguageProvider>
    </MantineProvider>
  );
}
