import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

interface MetaPage {
  slug: string
  title: string
  section: string
  tabs: Array<{ label: string, slug: string, file: string }>
}

interface Meta {
  pages: MetaPage[]
}

interface SidebarLink {
  text: string
  link: string
}

interface SidebarGroup {
  text: string
  link?: string
  collapsed: boolean
  items: SidebarItem[]
}

type SidebarItem = SidebarLink | SidebarGroup

interface ComponentNavNode {
  text: string
  slug?: string
  children?: ComponentNavNode[]
}

/**
 * Component categories from the navigation tree in the m3.material.io Angular
 * bundle, not from the route order in `meta/pages.json`. Keep the original
 * labels and ordering; the fallback below still includes newly added pages.
 */
const COMPONENT_NAV: ComponentNavNode[] = [
  { text: 'Components overview', slug: 'components' },
  { text: 'App bars', slug: 'components/app-bars' },
  { text: 'Badges', slug: 'components/badges' },
  {
    text: 'Buttons',
    children: [
      { text: 'All buttons', slug: 'components/all-buttons' },
      { text: 'Button groups', slug: 'components/button-groups' },
      { text: 'Buttons', slug: 'components/buttons' },
      { text: 'Extended FABs', slug: 'components/extended-fab' },
      { text: 'FAB menu', slug: 'components/fab-menu' },
      { text: 'FABs', slug: 'components/floating-action-button' },
      { text: 'Icon buttons', slug: 'components/icon-buttons' },
      { text: 'Segmented buttons', slug: 'components/segmented-buttons' },
      { text: 'Split button', slug: 'components/split-button' },
    ],
  },
  { text: 'Cards', slug: 'components/cards' },
  { text: 'Carousel', slug: 'components/carousel' },
  { text: 'Checkbox', slug: 'components/checkbox' },
  { text: 'Chips', slug: 'components/chips' },
  {
    text: 'Date & time pickers',
    children: [
      { text: 'Date pickers', slug: 'components/date-pickers' },
      { text: 'Time pickers', slug: 'components/time-pickers' },
    ],
  },
  { text: 'Dialogs', slug: 'components/dialogs' },
  { text: 'Divider', slug: 'components/divider' },
  { text: 'Lists', slug: 'components/lists' },
  {
    text: 'Loading & progress',
    children: [
      { text: 'Loading indicator', slug: 'components/loading-indicator' },
      { text: 'Progress indicators', slug: 'components/progress-indicators' },
    ],
  },
  { text: 'Menus', slug: 'components/menus' },
  {
    text: 'Navigation',
    children: [
      { text: 'Navigation bar', slug: 'components/navigation-bar' },
      { text: 'Navigation drawer', slug: 'components/navigation-drawer' },
      { text: 'Navigation rail', slug: 'components/navigation-rail' },
    ],
  },
  { text: 'Radio button', slug: 'components/radio-button' },
  { text: 'Scroll fields', slug: 'components/scroll-fields' },
  { text: 'Search', slug: 'components/search' },
  {
    text: 'Sheets',
    children: [
      { text: 'Bottom sheets', slug: 'components/bottom-sheets' },
      { text: 'Side sheets', slug: 'components/side-sheets' },
    ],
  },
  { text: 'Sliders', slug: 'components/sliders' },
  { text: 'Snackbar', slug: 'components/snackbar' },
  { text: 'Switch', slug: 'components/switch' },
  { text: 'Tabs', slug: 'components/tabs' },
  { text: 'Text fields', slug: 'components/text-fields' },
  { text: 'Toolbars', slug: 'components/toolbars' },
  { text: 'Tooltips', slug: 'components/tooltips' },
]

const metaFile = fileURLToPath(new URL('../meta/pages.json', import.meta.url))
const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')) as Meta

const SECTION_ORDER = ['foundations', 'styles', 'components', 'develop']
const SECTION_LABELS: Record<string, string> = {
  foundations: 'Foundations',
  styles: 'Styles',
  components: 'Components',
  develop: 'Develop',
}

export function buildSidebar() {
  const bySection = new Map<string, MetaPage[]>()
  const bySlug = new Map<string, MetaPage>()
  for (const page of meta.pages) {
    bySlug.set(page.slug, page)
    const list = bySection.get(page.section) ?? []
    list.push(page)
    bySection.set(page.section, list)
  }
  const sections = [...bySection.keys()].sort((a, b) => {
    const indexA = SECTION_ORDER.indexOf(a)
    const indexB = SECTION_ORDER.indexOf(b)
    return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB)
  })
  return sections.map((section) => {
    const pages = bySection.get(section) ?? []
    const items = section === 'components'
      ? componentItems(pages, bySlug)
      : groupedItems(pages)
    return {
      text: SECTION_LABELS[section] ?? titleCase(section),
      collapsed: true,
      items,
    }
  })
}

function componentItems(pages: MetaPage[], bySlug: Map<string, MetaPage>): SidebarItem[] {
  const used = new Set<string>()
  const items: SidebarItem[] = []
  for (const node of COMPONENT_NAV) {
    const item = componentNavItem(node, bySlug, used)
    if (item) {
      items.push(item)
    }
  }
  for (const page of pages) {
    if (!used.has(page.slug)) {
      items.push(pageItem(page))
    }
  }
  return items
}

function componentNavItem(node: ComponentNavNode, bySlug: Map<string, MetaPage>, used: Set<string>): SidebarItem | null {
  if (node.children) {
    const items = node.children
      .map(child => componentNavItem(child, bySlug, used))
      .filter((item): item is SidebarItem => Boolean(item))
    return {
      text: node.text,
      collapsed: true,
      items,
    }
  }
  if (!node.slug) {
    return null
  }
  const page = bySlug.get(node.slug)
  if (!page) {
    return null
  }
  used.add(page.slug)
  return pageItem(page, node.text)
}

function groupedItems(pages: MetaPage[]): SidebarItem[] {
  const topLevel: SidebarItem[] = []
  const groups = new Map<string, SidebarItem[]>()
  for (const page of pages) {
    const rest = page.slug.split('/').slice(1)
    if (rest.length > 1) {
      const key = rest[0]!
      const group = groups.get(key) ?? []
      group.push(pageItem(page))
      groups.set(key, group)
    }
    else {
      topLevel.push(pageItem(page))
    }
  }
  return [
    ...topLevel,
    ...[...groups.entries()].map(([key, items]) => ({
      text: titleCase(key),
      collapsed: true,
      items,
    })),
  ]
}

function pageItem(page: MetaPage, text = page.title): SidebarItem {
  const first = page.tabs[0]
  const link = routeFromFile(first?.file ?? `${page.slug}.md`)
  if (page.tabs.length <= 1) {
    return { text, link }
  }
  return {
    text,
    link,
    collapsed: true,
    // These children exist only so VitePress can match the active tab route
    // (Specs/Guidelines/...). CSS hides them; the sidebar shows one page node.
    items: page.tabs.map(tab => ({
      text: tab.label,
      link: routeFromFile(tab.file),
    })),
  }
}

function routeFromFile(file: string): string {
  const normalized = file.replaceAll('\\', '/')
  const marker = 'skills/material-design/references/'
  const index = normalized.lastIndexOf(marker)
  const relative = index === -1
    ? normalized.replace(/^docs\//, '')
    : normalized.slice(index + marker.length)
  return `/${relative.replace(/\.md$/, '')}`
}

function titleCase(value: string): string {
  if (value === 'xr') {
    return 'XR'
  }
  const label = value.replaceAll('-', ' ')
  return label.charAt(0).toUpperCase() + label.slice(1)
}
