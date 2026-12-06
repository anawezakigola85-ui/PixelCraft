/**
 * Visual identity for template cards.
 *
 * Templates used to be summarised with a scaled-down wireframe of their layout,
 * which looked like thin lines inside a wide card. Instead every card now gets
 * a real photo/video poster plus a large, readable icon that matches its topic,
 * a palette-accented badge and a short label. The result is deterministic:
 * the same template always shows the same icon, badge shape and colours.
 */

import type { Template } from './types'

const VIBE_ICONS: Record<string, string> = {
  coffee: '☕',
  city: '🏙️',
  travel: '✈️',
  outdoors: '🏔️',
  fitness: '💪',
  food: '🍜',
  fashion: '👗',
  study: '📚',
  music: '🎧',
  pets: '🐾',
  business: '💼',
  party: '🎉',
  night: '🌙',
  market: '🛍️',
  journey: '🚆',
  ocean: '🌊',
  beauty: '✨',
  gaming: '🎮',
}

/** Topic keywords, checked in order, so each card gets a fitting icon. */
const KEYWORD_ICONS: Array<[string[], string]> = [
  [['coffee', 'cafe', 'latte', 'espresso'], '☕'],
  [['morning', '5am', '5 am', 'early'], '🌅'],
  [['recipe', 'food', 'meal', 'menu', 'restaurant', 'foodie', 'bite', 'cook'], '🍜'],
  [['skincare', 'makeup', 'beauty', 'glow', 'grwm', 'skin'], '💅'],
  [['outfit', 'fashion', 'streetwear', 'fit check', 'style', 'street style', 'look'], '👗'],
  [['workout', 'abs', 'gym', 'fitness', 'sport', 'health', 'strong', 'training'], '💪'],
  [['study', 'exam', 'school', 'focus', 'class', 'student', 'desk setup', 'desk'], '📚'],
  [['lyric', 'karaoke', 'beat', 'song', 'music', 'dance', 'sound', 'sing'], '🎧'],
  [['pet', 'dog', 'cat', 'zoomies'], '🐾'],
  [['gaming', 'game', 'clutch', 'ranked'], '🎮'],
  [['birthday', 'party', 'celebrat', 'wedding', 'invit'], '🎉'],
  [['night', 'midnight', 'city lights'], '🌙'],
  [['ocean', 'beach', 'wave', 'salt'], '🌊'],
  [['mountain', 'nature', 'forest', 'trail', 'wild'], '🏔️'],
  [['city', 'urban', 'street', 'walk'], '🏙️'],
  [['travel', 'trip', 'journey', 'window', 'station'], '✈️'],
  [['sale', 'promo', 'discount', 'banner', 'advert', 'ads', 'offer'], '🏷️'],
  [['business', 'brand', 'pitch', 'report', 'growth', 'linkedin', 'resume', 'corporate', 'founder'], '💼'],
  [['quote', 'mindset', 'motivat', 'reminder'], '💬'],
  [['tutorial', 'how to', 'hack', 'diy', 'step by step'], '🛠️'],
  [['unboxing', 'review', 'product', 'package'], '📦'],
  [['event', 'flyer', 'webinar', 'workshop', 'conference'], '🎟️'],
  [['certificate', 'award', 'completion'], '🏅'],
  [['property', 'real estate', 'listing', 'home'], '🏠'],
  [['fundraiser', 'community', 'donate', 'give'], '❤️'],
  [['app', 'launch', 'live', 'download'], '🚀'],
  [['book', 'ebook', 'playbook', 'volume'], '📖'],
  [['code', 'tech', 'laptop', 'developer'], '💻'],
  [['clean', 'reset', 'routine'], '🧹'],
  [['couple', 'love', 'person', 'together'], '💞'],
  [['glitch', 'signal', 'digital'], '📺'],
  [['speed', 'ramp', 'motion'], '⏩'],
  [['mirror', 'symmetry', 'flip'], '🪞'],
  [['spin', 'circle', 'rotation'], '🔄'],
  [['zoom', 'smooth'], '🔍'],
  [['split', 'double', 'dual', 'layer'], '🪟'],
  [['green screen', 'chroma'], '🟩'],
  [['trailer', 'cinematic', 'film', 'movie', 'documentary'], '🎥'],
  [['transition', 'trend', 'viral'], '✨'],
  [['aesthetic', 'soft edit', 'mood', 'little moments'], '✨'],
  [['before', 'after', 'reveal'], '🔁'],
  [['challenge', 'day'], '🏆'],
  [['pov', 'storytime', 'skit', 'comedy', 'funny', 'story'], '🎭'],
  [['news', 'breaking'], '📰'],
  [['duet', 'tag'], '👯'],
  [['unbox', 'package'], '📦'],
  [['outro', 'subscribe', 'channel'], '🔔'],
  [['banner', 'cover', 'thumbnail'], '🖼️'],
  [['certificate', 'award'], '🏅'],
  [['infographic', 'data', 'stats', 'numbers'], '📊'],
]

const CATEGORY_ICON_SETS: Record<string, string[]> = {
  TikTok: ['🎵', '🎬', '🔥', '⚡', '💫'],
  CapCut: ['✂️', '🎞️', '⚡', '🎬', '🎚️'],
  Canva: ['🎨', '🖼️', '✨', '🖌️', '📐'],
  Instagram: ['📸', '💫', '❤️', '🖼️'],
  YouTube: ['▶️', '🎬', '📺', '🎥'],
  Reels: ['🎬', '💫', '⚡', '📱'],
  Shorts: ['⚡', '📱', '💨', '🎬'],
  Music: ['🎧', '🎤', '🎵', '🥁'],
  Cinematic: ['🎥', '🎞️', '🌆', '🎬'],
  Business: ['💼', '📈', '📊', '🏢'],
  Marketing: ['📣', '📢', '🎯', '📈'],
  Education: ['🎓', '📚', '📝', '🧠'],
  Gaming: ['🎮', '🕹️', '🎯', '⚔️'],
  Sports: ['⚽', '🏆', '🏀', '🎯'],
  Fashion: ['👗', '👕', '🕶️', '👠'],
  Birthday: ['🎂', '🎉', '🎈', '🎁'],
  Event: ['🎟️', '🎤', '🎪', '📅'],
  Travel: ['✈️', '🧳', '🗺️', '🏝️'],
  Motivation: ['🔥', '💪', '🚀', '🧠'],
  Quotes: ['💬', '📝', '✨', '🪶'],
  Ads: ['📢', '🏷️', '🎯', '📣'],
}

const CATEGORY_ICONS: Record<string, string> = {
  TikTok: '🎵',
  CapCut: '✂️',
  Canva: '🎨',
  Instagram: '📸',
  YouTube: '▶️',
  Reels: '🎬',
  Shorts: '⚡',
  Music: '🎧',
  Cinematic: '🎥',
  Business: '💼',
  Marketing: '📣',
  Education: '🎓',
  Gaming: '🎮',
  Sports: '⚽',
  Fashion: '👗',
  Birthday: '🎂',
  Event: '🎟️',
  Travel: '✈️',
  Motivation: '🔥',
  Quotes: '💬',
  Ads: '📢',
}

const FALLBACK_ICONS = ['✨', '🌟', '💫', '🔥', '🎬', '📸', '🎨', '🎯', '🌈', '⚡', '🫶', '💡', '🌿', '🎵', '🎞️', '🖼️']

const FALLBACK_COLORS: Array<[string, string]> = [
  ['#7C3AED', '#00E5FF'],
  ['#F43F5E', '#FBBF24'],
  ['#10B981', '#22D3EE'],
  ['#EC4899', '#A371F7'],
  ['#F97316', '#FBBF24'],
  ['#0EA5E9', '#A3E635'],
]

const BUILDER_SHORT: Record<string, string> = {
  'Hook Formula': 'HOOK',
  'Caption Pop': 'CAPTIONS',
  'Quote Card': 'QUOTE',
  'Countdown Card': 'COUNTDOWN',
  'Photo Dump': 'PHOTO DUMP',
  'Split Screen': 'SPLIT',
  'How To': 'HOW TO',
  'Beat Drop': 'BEAT',
  'Before & After': 'BEFORE / AFTER',
}

function hash(input: string): number {
  let value = 0
  for (let i = 0; i < input.length; i += 1) value = (value * 31 + input.charCodeAt(i)) | 0
  return Math.abs(value)
}

function isDarkEnough(color: string): boolean {
  const hex = color.replace('#', '')
  if (hex.length !== 6) return false
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 < 225
}

export interface TemplateVisual {
  icon: string
  accent: string
  secondary: string
  label: string
  shortLabel: string
  /** Badge shape varies per template so cards never feel copy-pasted. */
  shape: 'rounded' | 'circle' | 'squircle' | 'diamond'
  rotation: number
}

export function templateVisual(template: Template): TemplateVisual {
  const seed = hash(`${template.id}|${template.name}`)
  const search = `${template.id} ${template.name} ${template.style} ${template.category} ${template.description}`.toLowerCase()
  const vibe = template.id.startsWith('gen-') ? template.id.split('-')[1] : ''

  let icon = VIBE_ICONS[vibe] || ''
  if (!icon) {
    for (const [keywords, candidate] of KEYWORD_ICONS) {
      if (keywords.some((keyword) => search.includes(keyword))) {
        icon = candidate
        break
      }
    }
  }
  const categorySet = CATEGORY_ICON_SETS[template.category]
  if (!icon && categorySet) icon = categorySet[seed % categorySet.length]
  if (!icon) icon = CATEGORY_ICONS[template.category] || ''
  if (!icon) icon = FALLBACK_ICONS[seed % FALLBACK_ICONS.length]

  const colors = (template.layoutPreview?.colors || []).filter((color) => /^#[0-9a-f]{6}$/i.test(color))
  const accent = colors.find(isDarkEnough) || colors[0] || FALLBACK_COLORS[seed % FALLBACK_COLORS.length][0]
  const fallback = FALLBACK_COLORS[seed % FALLBACK_COLORS.length]
  const secondary = colors.find((color) => color !== accent) || fallback[1]

  const isGenerated = template.id.startsWith('gen-')
  const builder = template.description.split(' · ')[0]
  const label = isGenerated ? (BUILDER_SHORT[builder] || builder || template.style) : template.style

  const shapes: TemplateVisual['shape'][] = ['rounded', 'circle', 'squircle', 'diamond']
  const rotations = [-4, 0, 3, 0]

  return {
    icon,
    accent,
    secondary,
    label,
    shortLabel: (label || template.category).toUpperCase(),
    shape: shapes[seed % shapes.length],
    rotation: rotations[seed % rotations.length],
  }
}
