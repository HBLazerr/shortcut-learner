import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { WINDOWS_SHORTCUTS, type AppSlug } from '@/data/shortcuts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function AppShortcuts() {
	const { slug } = useParams<{ slug: AppSlug }>()
	const app = useMemo(() => WINDOWS_SHORTCUTS.find((a) => a.slug === slug), [slug])
	if (!app) return <div className="p-6">Not found.</div>

	return (
		<div className="p-6 space-y-4">
			<div className="flex items-center justify-between gap-4 flex-wrap">
				<h1 className="text-2xl font-semibold">{app.name} — Windows</h1>
				<Input placeholder="Filter actions or keys..." className="max-w-sm" />
			</div>
			<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
				{app.shortcuts.map((s) => (
					<Card key={s.id}>
						<CardHeader>
							<CardTitle className="text-base">{s.action}</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="text-sm text-muted-foreground">{s.context ?? 'General'}</div>
							<div className="mt-2 font-mono text-sm">{s.keys}</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}

