import { StyleSheet } from 'react-native-unistyles'

const lightTheme = {
    colors: {
        primary: '#ff1ff4',
        secondary: '#1ff4ff',
        background: 'white',
        text: 'black'
    },
    gap: (v: number) => v * 8
}

const darkTheme = {
    colors: {
        primary: '#aa12ff',
        secondary: 'pink',
        background: 'black',
        text: 'white'
    },
    gap: (v: number) => v * 8
}

const appThemes = {
    light: lightTheme,
    dark: darkTheme
}

const breakpoints = {
    xs: 0,
    sm: 300,
    md: 500,
    lg: 800,
    xl: 1200
} as const

type AppBreakpoints = typeof breakpoints
type AppThemes = typeof appThemes

/* eslint-disable @typescript-eslint/no-empty-object-type */
declare module 'react-native-unistyles' {
    export interface UnistylesThemes extends AppThemes {}
    export interface UnistylesBreakpoints extends AppBreakpoints {}
}
/* eslint-enable*/

StyleSheet.configure({
    settings: {
        adaptiveThemes: true,
    },
    breakpoints,
    themes: appThemes
})