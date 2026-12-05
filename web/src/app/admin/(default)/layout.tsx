import { SidebarInset } from '@/components/ui'
import { AdminSidebar } from './(components)/sidebar'

export default function DefaultLayout({ children }: LayoutProps<'/admin'>) {
	return (
		<>
			<AdminSidebar />
			<SidebarInset className='min-w-0'>{children}</SidebarInset>
		</>
	)
}
