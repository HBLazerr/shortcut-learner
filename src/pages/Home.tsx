import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'

export default function Home() {
	const apps = [
		{ to: '/app/windows', title: 'Windows Global', desc: 'System-wide shortcuts.' },
		{ to: '/app/vscode', title: 'VS Code', desc: 'Code faster with key combos.' },
		{ to: '/app/google-docs', title: 'Google Docs', desc: 'Write and format quickly.' },
		{ to: '/app/google-sheets', title: 'Google Sheets', desc: 'Navigate and transform data.' },
		{ to: '/app/figma', title: 'Figma', desc: 'Design efficiently.' },
		{ to: '/app/chrome', title: 'Chrome', desc: 'Browse productively.' },
	]

	return (
		<div className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Choose a track</h1>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{apps.map((a) => (
					<Link key={a.to} to={a.to}>
						<Card>
							<CardHeader>
								<CardTitle className="text-base">{a.title}</CardTitle>
							</CardHeader>
							<CardContent className="text-sm text-muted-foreground">{a.desc}</CardContent>
						</Card>
					</Link>
				))}
			</div>
		</div>
	)
}

