import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import '../globals.css'
import { cn } from '@/lib/utils'
import { ThemeProvider } from '@/providers/theme'
import { QueryProvider } from '@/providers/query'
import { Toaster, TooltipProvider } from '@/components/ui'
import { routing } from '@/i18n/routing'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
	title: 'Gemstore',
	description: 'Gemstore',
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) return notFound()

	return (
		<html
			lang={locale}
			suppressHydrationWarning
			className={cn(
				'h-full',
				'antialiased',
				geistSans.variable,
				geistMono.variable,
				'font-sans',
				inter.variable,
			)}>
			<body className='min-h-screen flex flex-col'>
				<NextIntlClientProvider>
					<QueryProvider>
						<ThemeProvider>
							<TooltipProvider>
								{children}
								<Toaster />
							</TooltipProvider>
						</ThemeProvider>
					</QueryProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	)
}
