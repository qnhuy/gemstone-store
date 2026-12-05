'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/providers/theme'
import { Button } from '../ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui'
import { THEMES } from '@/constants'
import { useTranslations } from 'next-intl'

export function ThemeToggle() {
	const t = useTranslations('common.theme')
	const { toggleTheme, theme } = useTheme()

	return (
		<Tooltip>
			<TooltipTrigger
				render={
					<Button
						onClick={toggleTheme}
						size='icon'
						aria-label='Toggle dark mode'
						className='rounded-full bg-background hover:bg-foreground/10 text-foreground'>
						<Sun className='block dark:hidden' />
						<Moon className='hidden dark:block' />
					</Button>
				}
			/>

			{theme && (
				<TooltipContent>
					{theme === THEMES.DARK ? t('changeToLight') : t('changeToDark')}
				</TooltipContent>
			)}
		</Tooltip>
	)
}
