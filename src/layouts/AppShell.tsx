import { Link, NavLink, Outlet } from 'react-router-dom'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const NAV = [
	{ to: '/', label: 'Home' },
	{ to: '/app/windows', label: 'Windows Global' },
	{ to: '/app/vscode', label: 'VS Code' },
	{ to: '/app/google-docs', label: 'Google Docs' },
	{ to: '/app/google-sheets', label: 'Google Sheets' },
	{ to: '/app/figma', label: 'Figma' },
	{ to: '/app/chrome', label: 'Chrome' },
]

export function AppShell() {
	return (
		<div className="min-h-screen grid grid-cols-[260px_1fr]">
			<aside className="border-r bg-background">
				<div className="h-14 flex items-center px-4 font-semibold tracking-tight">
					<Link to="/">Shortcut Learner</Link>
				</div>
				<Separator />
				<ScrollArea className="h-[calc(100vh-3.5rem)]">
					<nav className="flex flex-col p-2 gap-1">
						{NAV.map((i) => (
							<NavLink
								key={i.to}
								to={i.to}
								className={({ isActive }) =>
									cn(
										'px-3 py-2 rounded-md text-sm hover:bg-accent hover:text-accent-foreground',
										isActive && 'bg-accent text-accent-foreground'
									)
								}
							>
								{i.label}
							</NavLink>
						))}
					</nav>
				</ScrollArea>
			</aside>
			<main>
				<Outlet />
			</main>
		</div>
	)
}

export default AppShell

