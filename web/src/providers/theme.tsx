'use client'

import { STORAGE_KEYS, THEMES } from '@/constants'
import { ThemeProvider as NextThemeProvider } from '@wrksz/themes/next'
import { useTheme as useNextTheme } from '@wrksz/themes/client'
import { useLayoutEffect } from 'react'

function getIsDark(resolvedTheme?: string): boolean {
	if (resolvedTheme) {
		return resolvedTheme === THEMES.DARK
	}

	const saved = localStorage.getItem(STORAGE_KEYS.THEME)
	if (saved === THEMES.DARK) return true
	if (saved === THEMES.LIGHT) return false

	return window.matchMedia('(prefers-color-scheme: dark)').matches
}

// Đồng bộ lại class 'dark' trước khi paint khi đổi [locale] làm layout re-render
function ThemeClassSync() {
	const { resolvedTheme } = useNextTheme()

	useLayoutEffect(() => {
		document.documentElement.classList.toggle(THEMES.DARK, getIsDark(resolvedTheme))
	})

	return null
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	return (
		<NextThemeProvider
			attribute='class'
			defaultTheme='system'
			enableSystem
			disableTransitionOnChange
			storageKey={STORAGE_KEYS.THEME}>
			<ThemeClassSync />
			{children}
		</NextThemeProvider>
	)
}

export function useTheme() {
	const { resolvedTheme, setTheme } = useNextTheme()
	const theme = resolvedTheme === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT

	function toggleTheme() {
		setTheme(theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK)
	}

	return {
		theme,
		toggleTheme,
	}
}
