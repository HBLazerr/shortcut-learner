export type OS = 'windows'
export type AppSlug = 'windows' | 'vscode' | 'google-docs' | 'google-sheets' | 'figma' | 'chrome'

export interface ShortcutItem {
	id: string
	action: string
	keys: string
	context?: string
}

export interface AppShortcuts {
	slug: AppSlug
	name: string
	platform: OS
	shortcuts: ShortcutItem[]
}

export const APPS: Record<AppSlug, string> = {
	windows: 'Windows Global',
	vscode: 'VS Code',
	'google-docs': 'Google Docs',
	'google-sheets': 'Google Sheets',
	figma: 'Figma',
	chrome: 'Chrome',
}

export const WINDOWS_SHORTCUTS: AppShortcuts[] = [
	{
		slug: 'windows',
		name: 'Windows Global',
		platform: 'windows',
		shortcuts: [
			{ id: 'win-run', action: 'Open Run', keys: 'Win + R' },
			{ id: 'win-search', action: 'Open Search', keys: 'Win + S' },
			{ id: 'win-settings', action: 'Open Settings', keys: 'Win + I' },
			{ id: 'win-lock', action: 'Lock PC', keys: 'Win + L' },
			{ id: 'win-snap-left', action: 'Snap window left', keys: 'Win + Left' },
			{ id: 'win-snap-right', action: 'Snap window right', keys: 'Win + Right' },
			{ id: 'win-virtual-desktop', action: 'New virtual desktop', keys: 'Win + Ctrl + D' },
		],
	},
	{
		slug: 'vscode',
		name: 'VS Code',
		platform: 'windows',
		shortcuts: [
			{ id: 'vscode-cmd', action: 'Command Palette', keys: 'Ctrl + Shift + P' },
			{ id: 'vscode-find', action: 'Find', keys: 'Ctrl + F' },
			{ id: 'vscode-replace', action: 'Replace', keys: 'Ctrl + H' },
			{ id: 'vscode-multi-cursor', action: 'Add cursor below', keys: 'Ctrl + Alt + Down' },
			{ id: 'vscode-format', action: 'Format document', keys: 'Shift + Alt + F' },
			{ id: 'vscode-rename', action: 'Rename symbol', keys: 'F2' },
		],
	},
	{
		slug: 'google-docs',
		name: 'Google Docs',
		platform: 'windows',
		shortcuts: [
			{ id: 'docs-bold', action: 'Bold', keys: 'Ctrl + B' },
			{ id: 'docs-italic', action: 'Italic', keys: 'Ctrl + I' },
			{ id: 'docs-underline', action: 'Underline', keys: 'Ctrl + U' },
			{ id: 'docs-insert-link', action: 'Insert link', keys: 'Ctrl + K' },
			{ id: 'docs-heading-1', action: 'Heading 1', keys: 'Ctrl + Alt + 1' },
		],
	},
	{
		slug: 'google-sheets',
		name: 'Google Sheets',
		platform: 'windows',
		shortcuts: [
			{ id: 'sheets-format-currency', action: 'Format as currency', keys: 'Ctrl + Shift + 4' },
			{ id: 'sheets-insert-row', action: 'Insert row above', keys: 'Ctrl + Alt + =' },
			{ id: 'sheets-insert-link', action: 'Insert link', keys: 'Ctrl + K' },
			{ id: 'sheets-fill-down', action: 'Fill down', keys: 'Ctrl + D' },
		],
	},
	{
		slug: 'figma',
		name: 'Figma',
		platform: 'windows',
		shortcuts: [
			{ id: 'figma-frame', action: 'Frame tool', keys: 'F' },
			{ id: 'figma-pen', action: 'Pen tool', keys: 'P' },
			{ id: 'figma-text', action: 'Text tool', keys: 'T' },
			{ id: 'figma-rename', action: 'Rename', keys: 'Ctrl + R' },
		],
	},
	{
		slug: 'chrome',
		name: 'Chrome',
		platform: 'windows',
		shortcuts: [
			{ id: 'chrome-new-tab', action: 'New tab', keys: 'Ctrl + T' },
			{ id: 'chrome-close-tab', action: 'Close tab', keys: 'Ctrl + W' },
			{ id: 'chrome-reopen-tab', action: 'Reopen closed tab', keys: 'Ctrl + Shift + T' },
			{ id: 'chrome-devtools', action: 'Toggle DevTools', keys: 'Ctrl + Shift + I' },
		],
	},
]

export function getAllShortcuts(): AppShortcuts[] {
	return WINDOWS_SHORTCUTS
}

