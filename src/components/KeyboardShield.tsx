import { useEffect, useRef } from 'react'

const BLOCKED_KEYS = new Set([
	'F1',
	'F5',
	'F11',
	'F12',
	'\'',
])

function isBlockedCombo(e: KeyboardEvent | React.KeyboardEvent): boolean {
	const key = e.key
	const ctrl = (e as KeyboardEvent).ctrlKey ?? (e as React.KeyboardEvent).ctrlKey
	const shift = (e as KeyboardEvent).shiftKey ?? (e as React.KeyboardEvent).shiftKey
	const alt = (e as KeyboardEvent).altKey ?? (e as React.KeyboardEvent).altKey

	if (BLOCKED_KEYS.has(key)) return true

	// Common browser/system combos we want to suppress during training
	if (ctrl) {
		if (['s', 'p', 'r', 'l', 'f', 't', 'w', 'n', 'o', 'u', 'k', 'j', '/', 'g'].includes(key.toLowerCase())) return true
		if (shift && ['i', 'p', 't', 'n', 'w'].includes(key.toLowerCase())) return true
	}
	// Prevent page navigation/scroll during sessions
	if ([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) return true
	if (alt && ['ArrowLeft', 'ArrowRight'].includes(key)) return true

	return false
}

export function KeyboardShield({ active }: { active: boolean }) {
	const ref = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		if (!active) return
		const el = ref.current
		if (!el) return
		el.focus({ preventScroll: true })

		const handleWindow = (e: KeyboardEvent) => {
			if (!active) return
			if (isBlockedCombo(e)) {
				e.preventDefault()
				e.stopPropagation()
			}
		}
		window.addEventListener('keydown', handleWindow, { capture: true })
		window.addEventListener('keypress', handleWindow, { capture: true })
		window.addEventListener('keyup', handleWindow, { capture: true })
		return () => {
			window.removeEventListener('keydown', handleWindow, { capture: true } as any)
			window.removeEventListener('keypress', handleWindow, { capture: true } as any)
			window.removeEventListener('keyup', handleWindow, { capture: true } as any)
		}
	}, [active])

	if (!active) return null

	return (
		<div
			ref={ref}
			tabIndex={0}
			className="fixed inset-0 outline-none"
			onKeyDown={(e) => {
				if (isBlockedCombo(e)) {
					e.preventDefault()
					e.stopPropagation()
				}
			}}
		/>
	)
}

export default KeyboardShield
