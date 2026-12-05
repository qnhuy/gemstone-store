import { ThemeToggle } from '@/components/shared'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarTrigger,
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@/components/ui'
import { ChartPie, MoveRight, Package } from 'lucide-react'
import Link from 'next/link'

const sidebarItems = [
	{
		name: 'Dashboard',
		href: '/admin',
		icon: <ChartPie />,
		tooltip: 'Go to admin dashboard',
	},
	{
		name: 'Product',
		href: '/admin/products',
		icon: <Package />,
		tooltip: 'Go to product',
	},
]

export function AdminSidebar() {
	return (
		<Sidebar collapsible='icon'>
			<SidebarHeader>
				<SidebarTrigger />
			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Admin Sidebar</SidebarGroupLabel>
					<SidebarMenu>
						{sidebarItems.map((item) => (
							<SidebarMenuItem key={item.name}>
								<SidebarMenuButton render={<Link href={item.href} />}>
									<Tooltip>
										<TooltipTrigger render={item.icon} />
										<TooltipContent>{item.tooltip}</TooltipContent>
									</Tooltip>
									{item.name}
								</SidebarMenuButton>
								<SidebarMenuAction>
									<MoveRight />
								</SidebarMenuAction>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<ThemeToggle />
			</SidebarFooter>
		</Sidebar>
	)
}
