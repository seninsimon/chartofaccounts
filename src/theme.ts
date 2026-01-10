import { createTheme } from '@mantine/core';

export const theme = createTheme({
    colors: {
        // Custom premium colors will go here
        brand: [
            '#e5f4ff',
            '#cce9ff',
            '#99d1ff',
            '#66b9ff',
            '#33a1ff',
            '#0089ff',
            '#006ecb',
            '#005398',
            '#003865',
            '#001d32',
        ],
    },
    shadows: {
        md: '1px 1px 3px rgba(0, 0, 0, .25)',
        xl: '5px 5px 3px rgba(0, 0, 0, .25)',
    },
    headings: {
        fontFamily: 'Inter, sans-serif',
    },
});
