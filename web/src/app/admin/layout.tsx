import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import '../globals.css'
import { cn } from '@/lib/utils'
import { ThemeProvider } from '@/providers/theme'
import { QueryProvider } from '@/providers/query'
import { SidebarProvider, Toaster, TooltipProvider } from '@/components/ui'
import { NextIntlClientProvider } from 'next-intl'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: 'Gemstore Admin',
	description: 'Gemstore Admin',
}

export default async function AdminLayout({ children }: LayoutProps<'/admin'>) {
	return (
		<html
			lang='en'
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
							<SidebarProvider>
								<TooltipProvider delay={700}>
									{children}
									<Toaster />
								</TooltipProvider>
							</SidebarProvider>
						</ThemeProvider>
					</QueryProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	)
}
