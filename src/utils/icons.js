/**
 * Icons referenced by name from the data files.
 * Importing them individually (instead of `import * as icons`) keeps the
 * bundle small. To use a new icon in a data file, add it here first:
 * https://lucide.dev/icons
 */
import {
  Blocks,
  Container,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  LayoutTemplate,
  MonitorSmartphone,
  Puzzle,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-vue-next'

export const icons = {
  Blocks,
  Container,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  LayoutTemplate,
  MonitorSmartphone,
  Puzzle,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
}

export const getIcon = (name) => icons[name] ?? Sparkles
