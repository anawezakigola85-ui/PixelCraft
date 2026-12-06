/**
 * Endless TikTok / CapCut style template generator.
 *
 * CapCut and TikTok never show a finite gallery, so the Template Library can
 * keep loading fresh designs. Every template here is still a real, editable
 * project: it has its own layer list, palette and a genuine CC0 / CC BY photo
 * or video from the verified media catalogue. Generation is deterministic, so
 * the same index always produces the same template (stable React keys, stable
 * projects after applying).
 */

import type { AspectRatio, Template, TemplateMedia } from '../lib/types'
import { TEMPLATE_MEDIA_CATALOG } from '../data/templateMedia'

type TemplateElement = Template['elements'][number]

const FONT = "'Inter', ui-sans-serif, system-ui, sans-serif"
const SERIF = "Georgia, 'Times New Roman', serif"

interface Vibe {
  key: string
  label: string
  names: string[]
  hooks: string[]
  subs: string[]
  quotes: string[]
  tags: string[]
  styles: string[]
  media: string[]
}

/**
 * Content bank. Each vibe pairs short, real-world captions with matching
 * licensed media, so a generated card never shows a random unrelated photo.
 */
const VIBES: Vibe[] = [
  {
    key: 'coffee',
    label: 'Morning Coffee',
    names: ['Morning Coffee', 'Slow Morning', 'Coffee Diary', '5AM Club'],
    hooks: ['MORNING COFFEE', 'SLOW MORNING', '5 AM CLUB', 'COFFEE FIRST'],
    subs: ['a quiet start', 'no phone for ten minutes', 'just me and the cup', 'before the world wakes up'],
    quotes: ['Start slow. The day can wait.', 'Small rituals, big calm.', 'Pour the coffee, then the plans.'],
    tags: ['#morningroutine', '#coffeetok', '#slowliving'],
    styles: ['Soft Aesthetic', 'Warm Minimal', 'Golden Hour'],
    media: ['coffee', 'cafe', 'coffeeVideo'],
  },
  {
    key: 'city',
    label: 'City Walk',
    names: ['City Walk Diaries', 'Golden Hour Walk', 'Street Notes', 'Concrete Sunset'],
    hooks: ['WALK WITH ME', 'CITY GOLDEN HOUR', 'STREET SOUNDS', 'ONE MORE BLOCK'],
    subs: ['through the city', 'golden hour on the corner', 'no destination today', 'just following the light'],
    quotes: ['The city rewards the ones who walk.', 'Every street has a story.', 'Look up more often.'],
    tags: ['#citywalk', '#streetphotography', '#goldenhour'],
    styles: ['Urban Diary', 'Golden Hour', 'Documentary'],
    media: ['citywalk', 'citynight', 'citywalkVideo', 'nightdriveVideo'],
  },
  {
    key: 'travel',
    label: 'Travel Diary',
    names: ['Travel Diary', '48 Hour Guide', 'Take Me There', 'Window Seat'],
    hooks: ['TAKE ME THERE', '48 HOURS IN', 'WINDOW SEAT', 'PACK LIGHT'],
    subs: ['one city, two days', 'the itinerary is simple', 'say yes to the detour', 'leave room for surprise'],
    quotes: ['Collect moments, not things.', 'The best plan is a loose one.', 'Go somewhere that scares you a little.'],
    tags: ['#traveltok', '#wanderlust', '#citybreak'],
    styles: ['Travel Guide', 'Cinematic', 'Warm Wander'],
    media: ['travel', 'beach', 'sunset', 'travelVideo', 'sunsetVideo'],
  },
  {
    key: 'outdoors',
    label: 'Mountain Reset',
    names: ['Mountain Reset', 'Quiet Outside', 'Deep Breath', 'Trail Notes'],
    hooks: ['MOUNTAIN RESET', 'QUIET OUTSIDE', 'DEEP BREATH', 'BACK TO NATURE'],
    subs: ['the noise stays behind', 'one trail at a time', 'fresh air fixes most things', 'no signal, no problem'],
    quotes: ['Go outside. Everything gets quieter.', 'You are allowed to restart.', 'Move slowly and notice things.'],
    tags: ['#naturetok', '#hiking', '#reset'],
    styles: ['Cinematic Nature', 'Calm Adventure', 'Moody Outdoors'],
    media: ['mountains', 'nature', 'sky', 'natureVideo'],
  },
  {
    key: 'fitness',
    label: 'Fitness Challenge',
    names: ['7 Day Challenge', 'Quick Workout', 'Strong Start', 'No Excuses'],
    hooks: ['DAY 1 OF 7', '30 SECOND ABS', 'NO EQUIPMENT', 'STRONG START'],
    subs: ['follow along', 'results by Sunday', 'one more round', 'save this for tomorrow'],
    quotes: ['Start where you are. Use what you have.', 'Consistency beats intensity.', 'One more rep is still a win.'],
    tags: ['#fitnesstok', '#homeworkout', '#challenge'],
    styles: ['High Energy', 'Clean Fitness', 'Bold Training'],
    media: ['fitness', 'yoga', 'sports', 'sportsVideo'],
  },
  {
    key: 'food',
    label: 'Foodie Find',
    names: ['15 Second Recipe', 'Foodie Find', 'Hidden Gem', 'One Bite Away'],
    hooks: ['15 SECOND SNACK', 'HIDDEN GEM', 'ONE BITE AWAY', 'SAVE THIS RECIPE'],
    subs: ['three ingredients only', 'best bite in town', 'the sauce is the secret', 'you can make this tonight'],
    quotes: ['Good food, good mood.', 'The best tables are the busy ones.', 'Make it, taste it, share it.'],
    tags: ['#foodtok', '#recipe', '#foodie'],
    styles: ['Fast Foodie', 'Warm Table', 'Street Food'],
    media: ['food', 'recipe', 'mealprep', 'cookingVideo'],
  },
  {
    key: 'fashion',
    label: 'Fit Check',
    names: ['Outfit Transition', 'Streetwear Check', 'Three Looks', 'Fit Check'],
    hooks: ['FIT CHECK', 'THREE LOOKS', 'FIRST FIT VS FINAL', 'STREETWEAR CHECK'],
    subs: ['which one wins?', 'layering done right', 'same person, new energy', 'drop details below'],
    quotes: ['Wear what makes you stand taller.', 'Style is a language.', 'Confidence is the best layer.'],
    tags: ['#fitcheck', '#streetwear', '#ootd'],
    styles: ['Trendy Bright', 'Street Style', 'Studio Fashion'],
    media: ['fashion', 'shoes', 'clothes', 'portrait'],
  },
  {
    key: 'study',
    label: 'Study Session',
    names: ['Study With Me', 'Exam Week', 'Focus Session', 'Quiet Progress'],
    hooks: ['STUDY WITH ME', 'EXAM WEEK', '25 MINUTE FOCUS', 'NO DISTRACTIONS'],
    subs: ['one page at a time', 'coffee in hand', 'phone in another room', 'we finish what we start'],
    quotes: ['Small progress is still progress.', 'Focus is a skill you practise.', 'Future you is watching.'],
    tags: ['#studytok', '#focus', '#studentlife'],
    styles: ['Clean Focus', 'Soft Study', 'Minimal Desk'],
    media: ['study', 'books', 'desk', 'workspace', 'school'],
  },
  {
    key: 'music',
    label: 'Beat Drop',
    names: ['Beat Sync Edit', 'Lyric Video', 'Sound On', 'Night Set'],
    hooks: ['BEAT SYNC', 'LYRICS ON SCREEN', 'SOUND ON', 'ONE MORE DROP'],
    subs: ['cut on the kick', 'feel the rhythm', 'sing it louder', 'wait for the drop'],
    quotes: ['Turn it up. Stay a while.', 'Some feelings only fit in a chorus.', 'Let the beat carry it.'],
    tags: ['#musictok', '#lyrics', '#soundon'],
    styles: ['Beat Drop', 'Music Lyrics', 'Night Stage'],
    media: ['music', 'concert', 'festival', 'concertVideo'],
  },
  {
    key: 'pets',
    label: 'Pet Tok',
    names: ['Pet Tok', 'Instant Zoomies', 'Walk Word', 'Tiny Chaos'],
    hooks: ['I SAID WALK', 'INSTANT ZOOMIES', 'PET TOK', 'CAUGHT BEING CUTE'],
    subs: ['and the ears went up', 'every single time', 'no thoughts, just joy', 'tag your pet person'],
    quotes: ['Dogs make ordinary days better.', 'Tiny paws, huge feelings.', 'The best hello is a wagging tail.'],
    tags: ['#pettok', '#dogsoftiktok', '#catsoftiktok'],
    styles: ['Funny Pet', 'Cute Playful', 'Soft Home'],
    media: ['cat', 'dog', 'catVideo'],
  },
  {
    key: 'business',
    label: 'Business Story',
    names: ['Founder Notes', 'Small Business Story', 'Behind The Brand', 'Growth Log'],
    hooks: ['BEHIND THE BRAND', 'FOUNDER NOTES', 'HOW WE STARTED', 'SMALL TEAM, BIG PLANS'],
    subs: ['day one vs today', 'the process nobody films', 'built one customer at a time', 'the boring part matters'],
    quotes: ['Build quietly. Let the work speak.', 'Small teams can do big things.', 'Show the process, not just the win.'],
    tags: ['#smallbusiness', '#founderstory', '#bts'],
    styles: ['Clean Corporate', 'Documentary', 'Warm Business'],
    media: ['business', 'office', 'chart', 'code'],
  },
  {
    key: 'party',
    label: 'Birthday Countdown',
    names: ['Birthday Countdown', 'Party Recap', 'One Big Wish', 'Celebrate Again'],
    hooks: ['BIRTHDAY WEEK', '3 DAYS LEFT', 'ONE BIG WISH', 'PARTY RECAP'],
    subs: ['surprise planned', 'all the moments', 'bring your best energy', 'same time next year'],
    quotes: ['Make a wish and mean it.', 'The best memories have witnesses.', 'Celebrate the people who show up.'],
    tags: ['#birthdaytok', '#party', '#memories'],
    styles: ['Festive Fun', 'Confetti Pop', 'Memory Cut'],
    media: ['birthday', 'festival', 'dance', 'danceVideo'],
  },
  {
    key: 'night',
    label: 'Night Drive',
    names: ['Night Drive', 'Midnight Notes', 'City Lights', 'Windows Down'],
    hooks: ['WINDOWS DOWN', 'CITY LIGHTS ON', 'MIDNIGHT NOTES', 'ONE MORE DRIVE'],
    subs: ['voice notes only', 'the long way home', 'no destination needed', 'let the radio decide'],
    quotes: ['Some thoughts only arrive at night.', 'Drive until the playlist ends.', 'The quiet hours are yours.'],
    tags: ['#nightdrive', '#latenight', '#citylights'],
    styles: ['Midnight Drive', 'Neon Night', 'Moody Roads'],
    media: ['citynight', 'nightroad', 'nightdriveVideo', 'rainVideo'],
  },
  {
    key: 'market',
    label: 'Market Day',
    names: ['Market Day', 'Local Finds', 'Support Small', 'Fresh Pick'],
    hooks: ['MARKET DAY', 'LOCAL FINDS', 'SUPPORT SMALL', 'FRESH PICK'],
    subs: ['everything here is local', 'the colours are the point', 'talk to the people who make it', 'bring cash and curiosity'],
    quotes: ['Buy less, choose well.', 'Every purchase is a vote.', 'The market knows the season.'],
    tags: ['#marketday', '#localfinds', '#shopsmall'],
    styles: ['Market Colour', 'Honest Documentary', 'Warm Street'],
    media: ['market', 'marketVideo', 'shopping'],
  },
  {
    key: 'journey',
    label: 'Window Seat',
    names: ['Window Seat', 'Station Stories', 'Next Stop', 'Passing Through'],
    hooks: ['WINDOW SEAT', 'NEXT STOP', 'PASSING THROUGH', 'STATION STORIES'],
    subs: ['booked one way', 'watch the world go by', 'arrive with no plan', 'the journey is the post'],
    quotes: ['Every platform is a beginning.', 'Travel light, notice more.', 'The in-between is worth filming.'],
    tags: ['#traveltok', '#train', '#windowseat'],
    styles: ['Quiet Travel', 'Film Grain', 'Slow Motion'],
    media: ['train', 'airport', 'trainVideo'],
  },
  {
    key: 'ocean',
    label: 'Ocean Reset',
    names: ['Ocean Reset', 'Salt Air', 'Blue Hour', 'Wave Sounds'],
    hooks: ['SALT AIR', 'OCEAN RESET', 'BLUE HOUR', 'SOUND ON: WAVES'],
    subs: ['the only plan is the tide', 'barefoot for a while', 'leave the phone in the bag', 'let the water set the pace'],
    quotes: ['The ocean does not hurry.', 'Breathe in. Salt out.', 'Some places reset you instantly.'],
    tags: ['#ocean', '#beachday', '#bluehour'],
    styles: ['Cinematic Coast', 'Soft Blue', 'Slow Summer'],
    media: ['ocean', 'beach', 'oceanVideo', 'sunsetVideo'],
  },
  {
    key: 'beauty',
    label: 'Glow Routine',
    names: ['Glass Skin Steps', 'GRWM Soft', 'Night Routine', 'Glow Up Era'],
    hooks: ['GRWM', 'GLASS SKIN STEPS', 'NIGHT ROUTINE', 'GLOW UP ERA'],
    subs: ['no makeup look', 'do not skip this step', 'five minutes, real results', 'started silently'],
    quotes: ['Take care of the skin you are in.', 'Routine over rescue.', 'Glow is a habit.'],
    tags: ['#grwm', '#skincare', '#glowup'],
    styles: ['Soft Beauty', 'Clean Routine', 'Glass Skin'],
    media: ['skincare', 'makeup', 'flowers', 'art'],
  },
  {
    key: 'gaming',
    label: 'Gaming Clip',
    names: ['Clutch Moment', 'One Round Left', 'Gaming Montage', 'Ranked Recap'],
    hooks: ['CLUTCH OR KICK', 'ONE ROUND LEFT', 'WATCH THIS', 'RANKED RECAP'],
    subs: ['insane finish', 'do not blink', 'last second call', 'clip it before it disappears'],
    quotes: ['Clutch is a mindset.', 'One more round.', 'The comeback starts now.'],
    tags: ['#gaming', '#clutch', '#montage'],
    styles: ['Highlight Cut', 'Neon Gaming', 'Fast Montage'],
    media: ['gaming', 'code', 'desk'],
  },
]

const PALETTES: Array<{ colors: string[]; background: string }> = [
  { colors: ['#7C3AED', '#00E5FF', '#F472B6'], background: '#090A0F' },
  { colors: ['#F43F5E', '#FBBF24', '#00E5FF'], background: '#12070B' },
  { colors: ['#10B981', '#FBBF24', '#22D3EE'], background: '#06120F' },
  { colors: ['#EC4899', '#A371F7', '#22D3EE'], background: '#140714' },
  { colors: ['#F97316', '#FBBF24', '#EF4444'], background: '#140B05' },
  { colors: ['#FFFFFF', '#A371F7', '#22D3EE'], background: '#0A0A12' },
  { colors: ['#0EA5E9', '#22D3EE', '#A3E635'], background: '#04101A' },
  { colors: ['#EAB308', '#F43F5E', '#8B5CF6'], background: '#121004' },
  { colors: ['#22C55E', '#FACC15', '#FFFFFF'], background: '#06120A' },
  { colors: ['#A855F7', '#F472B6', '#FDE047'], background: '#100616' },
  { colors: ['#14B8A6', '#F97316', '#FFFFFF'], background: '#041312' },
  { colors: ['#FACC15', '#22D3EE', '#EC4899'], background: '#12100A' },
]

const TEAM_STEPS = [
  ['set the scene', 'film the details', 'cut on the beat'],
  ['start with a hook', 'show the process', 'end with the result'],
  ['pick your angle', 'keep it moving', 'post it today'],
  ['write the idea', 'shoot three takes', 'pick the best one'],
]

type BuildContext = {
  w: number
  h: number
  pad: number
  colors: string[]
  vibe: Vibe
  hook: string
  sub1: string
  sub2: string
  tag: string
  index: number
  aspect: AspectRatio
}

function fit(text: string, maxWidth: number, maxFont: number, min = 24): number {
  const byLength = Math.floor(maxWidth / Math.max(text.length * 0.58, 1))
  return Math.max(min, Math.min(maxFont, byLength))
}

function shape(
  kind: 'rect' | 'circle' | 'line',
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string,
  opacity = 1,
  z = 1,
  cornerRadius = 0,
  rotation = 0,
): TemplateElement {
  return {
    type: 'shape',
    params: { shape: kind, ...(rotation ? { rotation } : {}) },
    x: Math.round(x),
    y: Math.round(y),
    width: Math.round(width),
    height: Math.round(height),
    fill,
    opacity,
    z,
    ...(cornerRadius ? { cornerRadius } : {}),
  }
}

function text(
  value: string,
  x: number,
  y: number,
  width: number,
  size: number,
  color: string,
  z = 10,
  options: {
    align?: 'left' | 'center' | 'right'
    weight?: number
    family?: string
    opacity?: number
  } = {},
): TemplateElement {
  return {
    type: 'text',
    text: value,
    x: Math.round(x),
    y: Math.round(y),
    width: Math.round(width),
    height: Math.round(size * 1.3),
    fontSize: Math.round(size),
    fontWeight: options.weight || 800,
    color,
    textAlign: options.align || 'left',
    fontFamily: options.family || FONT,
    opacity: options.opacity ?? 1,
    z,
  }
}

/** A rounded label with centred text, useful for hashtags and badges. */
function chip(
  value: string,
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string,
  color: string,
  size: number,
  z = 6,
): TemplateElement[] {
  const fontSize = Math.min(size, Math.max(12, Math.floor((width - 24) / Math.max(value.length * 0.58, 1))))
  return [
    shape('rect', x, y, width, height, fill, 0.94, z, Math.round(height / 2)),
    text(value, x, y + (height - fontSize * 1.15) / 2, width, fontSize, color, z + 1, {
      align: 'center',
      weight: 700,
    }),
  ]
}

function splitLines(value: string, maxChars: number): string[] {
  const words = value.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length > maxChars && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, 3)
}

type Builder = (ctx: BuildContext) => TemplateElement[]

const BUILDERS: Array<{ label: string; style: string; build: Builder }> = [
  {
    label: 'Hook',
    style: 'Hook Formula',
    build: ({ w, h, pad, colors, vibe, hook, sub1, sub2, tag, index }) => {
      const elements: TemplateElement[] = [
        shape('circle', w * 0.55, h * 0.02, w * 0.78, w * 0.78, colors[0], 0.22, 1),
        shape('circle', -w * 0.24, h * 0.58, w * 0.6, w * 0.6, colors[1], 0.1, 2),
      ]
      elements.push(...chip(tag, pad, h * 0.1, Math.min(w * 0.4, 320), Math.max(46, h * 0.045), colors[1], '#05060A', Math.max(20, w * 0.022)))
      const hookSize = fit(hook, w - pad * 2, 116, 44)
      elements.push(text(hook, pad, h * 0.2, w - pad * 2, hookSize, '#FFFFFF', 10))
      elements.push(text(sub1, pad, h * 0.2 + hookSize * 1.35, w - pad * 2, fit(sub1, w - pad * 2, 52, 24), '#F4F4F5', 11, { weight: 600 }))
      elements.push(text(sub2, pad, h * 0.2 + hookSize * 1.35 + 66, w - pad * 2, fit(sub2, w - pad * 2, 40, 22), colors[1], 12, { weight: 700 }))
      elements.push(shape('rect', pad, h - pad - 64, Math.min(w * 0.26, 300), 12, colors[2], 1, 6, 999))
      elements.push(text(`@${vibe.key}`, pad, h - pad - 42, w * 0.5, 26, '#FFFFFF', 13, { weight: 600, opacity: 0.75 }))
      elements.push(text(String(1 + (index % 9)).padStart(2, '0'), w - pad - 120, h - pad - 84, 120, 86, colors[0], 5, { align: 'right', weight: 800, opacity: 0.6 }))
      return elements
    },
  },
  {
    label: 'Captions',
    style: 'Caption Pop',
    build: ({ w, h, pad, colors, hook, sub1, sub2, tag }) => {
      const elements: TemplateElement[] = [
        shape('rect', 0, h * 0.52, w, h * 0.48, '#05060A', 0.5, 1),
      ]
      elements.push(...chip(tag, pad, h * 0.08, Math.min(w * 0.38, 300), Math.max(44, h * 0.042), colors[0], '#FFFFFF', Math.max(18, w * 0.02)))
      const first = fit(hook, w - pad * 2, 84, 40)
      elements.push(text(hook, pad, h * 0.57, w - pad * 2, first, '#FFFFFF', 10))
      elements.push(text(sub1, pad, h * 0.57 + first * 1.32, w - pad * 2, fit(sub1, w - pad * 2, 64, 28), '#F4F4F5', 11, { weight: 700 }))
      elements.push(text(sub2, pad, h * 0.57 + first * 1.32 + 76, w - pad * 2, fit(sub2, w - pad * 2, 52, 24), colors[1], 12, { weight: 700 }))
      elements.push(shape('rect', pad, h * 0.88, w * 0.52, 10, '#FFFFFF', 0.22, 5, 999))
      elements.push(shape('rect', pad, h * 0.88, w * 0.18, 10, colors[1], 1, 6, 999))
      return elements
    },
  },
  {
    label: 'Quote',
    style: 'Quote Card',
    build: ({ w, h, pad, colors, vibe, index }) => {
      const quote = vibe.quotes[index % vibe.quotes.length]
      const lines = splitLines(quote, 24)
      const elements: TemplateElement[] = [
        shape('circle', w * 0.6, -h * 0.08, w * 0.7, w * 0.7, colors[1], 0.14, 1),
        text('“', pad, h * 0.06, w * 0.4, Math.min(w * 0.26, 240), colors[0], 6, { weight: 800, family: SERIF }),
        shape('rect', pad, h * 0.66, w - pad * 2, 3, '#FFFFFF', 0.35, 4),
      ]
      const maxFont = lines.length > 2 ? 62 : 76
      lines.forEach((line, i) => {
        elements.push(text(line, pad, h * 0.28 + i * (maxFont * 1.22), w - pad * 2, fit(line, w - pad * 2, maxFont, 30), '#FFFFFF', 10 + i, { family: SERIF, weight: 700 }))
      })
      elements.push(text(`— ${vibe.label}`, pad, h * 0.7, w - pad * 2, 28, colors[1], 14, { weight: 600 }))
      return elements
    },
  },
  {
    label: 'Countdown',
    style: 'Countdown Card',
    build: ({ w, h, pad, colors, hook, sub1, tag, index }) => {
      const number = String(10 - (index % 9)).padStart(2, '0')
      const elements: TemplateElement[] = [
        shape('circle', w * 0.45, h * 0.05, w * 0.9, w * 0.9, colors[0], 0.16, 1),
      ]
      elements.push(text(number, pad, h * 0.12, w - pad * 2, Math.min(w * 0.5, h * 0.4), colors[1], 6, { weight: 800 }))
      elements.push(text('DAYS LEFT', pad, h * 0.52, w - pad * 2, 34, '#FFFFFF', 10, { weight: 700 }))
      elements.push(text(hook, pad, h * 0.59, w - pad * 2, fit(hook, w - pad * 2, 76, 34), '#FFFFFF', 11))
      elements.push(text(sub1, pad, h * 0.68, w - pad * 2, fit(sub1, w - pad * 2, 42, 22), colors[2], 12, { weight: 600 }))
      for (let i = 0; i < 5; i += 1) {
        elements.push(shape('circle', pad + i * 46, h * 0.78, 26, 26, i === 0 ? colors[0] : '#FFFFFF', i === 0 ? 1 : 0.28, 5))
      }
      elements.push(...chip(tag, w - pad - Math.min(w * 0.34, 270), h * 0.1, Math.min(w * 0.34, 270), Math.max(44, h * 0.042), '#05060A', '#FFFFFF', Math.max(18, w * 0.02)))
      return elements
    },
  },
  {
    label: 'Photo Dump',
    style: 'Photo Dump',
    build: ({ w, h, pad, colors, hook, sub1, tag }) => {
      const elements: TemplateElement[] = [
        shape('rect', 0, 0, w, h * 0.24, '#05060A', 0.35, 1),
        shape('rect', w * 0.62, h * 0.5, w * 0.26, h * 0.24, '#FFFFFF', 0.2, 4, 18, -7),
        shape('rect', w * 0.1, h * 0.66, w * 0.24, h * 0.22, '#FFFFFF', 0.16, 4, 18, 6),
        shape('rect', w * 0.68, h * 0.76, w * 0.2, h * 0.16, '#FFFFFF', 0.14, 4, 16, 4),
      ]
      elements.push(text(hook, pad, h * 0.07, w - pad * 2, fit(hook, w - pad * 2, 80, 36), '#FFFFFF', 10))
      elements.push(text(sub1, pad, h * 0.17, w - pad * 2, fit(sub1, w - pad * 2, 36, 20), '#F4F4F5', 11, { weight: 600, opacity: 0.85 }))
      elements.push(...chip('1 / 6', pad, h * 0.86, 120, 42, '#05060A', '#FFFFFF', 20))
      elements.push(...chip(tag, w - pad - Math.min(w * 0.36, 290), h * 0.86, Math.min(w * 0.36, 290), 42, colors[0], '#FFFFFF', 18))
      return elements
    },
  },
  {
    label: 'Split',
    style: 'Split Screen',
    build: ({ w, h, pad, colors, hook, sub1, sub2, tag }) => {
      const elements: TemplateElement[] = [
        shape('rect', 0, h * 0.56, w, h * 0.44, '#0B0B12', 0.72, 1),
        shape('rect', pad, h * 0.56, Math.min(w * 0.2, 220), 9, colors[0], 1, 2, 999),
        shape('line', w * 0.5, h * 0.18, 3, h * 0.24, colors[1], 0.8, 3, 2),
      ]
      elements.push(...chip(tag, pad, h * 0.08, Math.min(w * 0.36, 290), Math.max(44, h * 0.042), '#05060A', '#FFFFFF', Math.max(18, w * 0.02)))
      elements.push(text(hook, pad, h * 0.62, w - pad * 2, fit(hook, w - pad * 2, 78, 34), '#FFFFFF', 10))
      elements.push(text(sub1, pad, h * 0.72, w - pad * 2, fit(sub1, w - pad * 2, 48, 24), '#F4F4F5', 11, { weight: 600 }))
      elements.push(text(sub2, pad, h * 0.79, w - pad * 2, fit(sub2, w - pad * 2, 36, 20), colors[1], 12, { weight: 700 }))
      return elements
    },
  },
  {
    label: 'Tutorial',
    style: 'How To',
    build: ({ w, h, pad, colors, hook, sub1, index }) => {
      const steps = TEAM_STEPS[index % TEAM_STEPS.length]
      const elements: TemplateElement[] = []
      elements.push(...chip('HOW TO', pad, h * 0.09, Math.min(w * 0.3, 240), Math.max(44, h * 0.042), colors[0], '#FFFFFF', Math.max(18, w * 0.02)))
      elements.push(text(hook, pad, h * 0.16, w - pad * 2, fit(hook, w - pad * 2, 72, 34), '#FFFFFF', 10))
      elements.push(text(sub1, pad, h * 0.27, w - pad * 2, fit(sub1, w - pad * 2, 38, 22), colors[2], 11, { weight: 600 }))
      steps.forEach((step, i) => {
        const y = h * 0.43 + i * h * 0.14
        const circle = Math.min(64, w * 0.075)
        elements.push(shape('circle', pad, y, circle, circle, i === 0 ? colors[0] : '#FFFFFF', i === 0 ? 1 : 0.18, 5))
        elements.push(text(String(i + 1), pad, y + circle * 0.18, circle, circle * 0.5, i === 0 ? '#05060A' : '#FFFFFF', 6, { align: 'center', weight: 800 }))
        elements.push(text(step, pad + circle + 24, y + circle * 0.12, w - pad * 2 - circle - 24, fit(step, w - pad * 2 - circle - 24, 42, 24), '#FFFFFF', 10, { weight: 700 }))
      })
      elements.push(...chip('SAVE THIS', pad, h * 0.88, Math.min(w * 0.32, 260), 46, colors[1], '#05060A', 20))
      return elements
    },
  },
  {
    label: 'Beat',
    style: 'Beat Drop',
    build: ({ w, h, pad, colors, sub1, sub2, tag }) => {
      const elements: TemplateElement[] = [
        shape('circle', w * 0.5, h * 0.28, w * 0.8, w * 0.8, colors[0], 0.18, 1),
      ]
      elements.push(text('BEAT', pad, h * 0.08, w - pad * 2, Math.min(w * 0.34, 300), '#FFFFFF', 8))
      elements.push(text('DROP', pad, h * 0.34, w - pad * 2, Math.min(w * 0.3, 270), colors[0], 8))
      elements.push(...chip('128 BPM', w - pad - 200, h * 0.1, 200, 46, '#05060A', '#FFFFFF', 20))
      elements.push(text(sub1, pad, h * 0.62, w - pad * 2, fit(sub1, w - pad * 2, 46, 24), '#FFFFFF', 10, { weight: 600 }))
      elements.push(text(sub2, pad, h * 0.69, w - pad * 2, fit(sub2, w - pad * 2, 34, 20), colors[1], 11, { weight: 700 }))
      const bars = 14
      const barWidth = (w - pad * 2) / (bars * 1.6)
      for (let i = 0; i < bars; i += 1) {
        const height = 24 + ((i * 47 + 31) % 120)
        const color = i % 3 === 0 ? colors[0] : i % 3 === 1 ? colors[1] : '#FFFFFF'
        elements.push(shape('rect', pad + i * barWidth * 1.6, h * 0.84 - height, barWidth, height, color, 0.9, 4, 6))
      }
      elements.push(text(tag, pad, h * 0.88, w - pad * 2, 24, '#FFFFFF', 12, { weight: 600, opacity: 0.8 }))
      return elements
    },
  },
  {
    label: 'Before After',
    style: 'Before & After',
    build: ({ w, h, pad, colors, hook, sub1, sub2, tag }) => {
      const elements: TemplateElement[] = [
        shape('line', w * 0.5, h * 0.16, 4, h * 0.34, colors[1], 0.9, 3, 2),
        shape('rect', 0, h * 0.56, w, h * 0.44, '#0B0B12', 0.68, 1),
      ]
      elements.push(...chip('BEFORE', pad, h * 0.1, 190, 50, '#05060A', '#FFFFFF', 20))
      elements.push(...chip('AFTER', w - pad - 190, h * 0.1, 190, 50, colors[0], '#05060A', 20))
      elements.push(text(hook, pad, h * 0.6, w - pad * 2, fit(hook, w - pad * 2, 76, 34), '#FFFFFF', 10))
      elements.push(text(sub1, pad, h * 0.7, w - pad * 2, fit(sub1, w - pad * 2, 46, 24), '#F4F4F5', 11, { weight: 600 }))
      elements.push(text(sub2, pad, h * 0.77, w - pad * 2, fit(sub2, w - pad * 2, 34, 20), colors[1], 12, { weight: 700 }))
      elements.push(text(tag, pad, h * 0.86, w - pad * 2, 24, '#FFFFFF', 13, { weight: 600, opacity: 0.8 }))
      return elements
    },
  },
]

/** Small deterministic pseudo-random choice so batches do not repeat in step. */
function pick<T>(list: T[], index: number): T {
  return list[index % list.length]
}

function mediaFor(vibe: Vibe, index: number): TemplateMedia {
  const key = pick(vibe.media, index)
  return TEMPLATE_MEDIA_CATALOG[key] || TEMPLATE_MEDIA_CATALOG.minimal
}

/**
 * Generate `count` real templates. Calling it again with a larger count keeps
 * every previously generated template identical.
 */
export function generateTemplates(count: number): Template[] {
  const safeCount = Math.max(0, Math.floor(count))
  const templates: Template[] = []

  for (let index = 0; index < safeCount; index += 1) {
    const vibe = pick(VIBES, index)
    const builder = pick(BUILDERS, Math.floor(index / 2))
    const palette = pick(PALETTES, index * 7)
    const category = index % 3 === 2 ? 'CapCut' : 'TikTok'
    let aspect: AspectRatio = '9:16'
    if (category === 'CapCut' && index % 15 === 2) aspect = '16:9'
    if (category === 'TikTok' && index % 19 === 6) aspect = '1:1'
    const size = aspect === '16:9' ? { w: 1920, h: 1080 } : aspect === '1:1' ? { w: 1080, h: 1080 } : { w: 1080, h: 1920 }
    const pad = Math.round(size.w * 0.075)

    const hook = pick(vibe.hooks, index + Math.floor(index / 7))
    const sub1 = pick(vibe.subs, index + Math.floor(index / 5))
    const sub2 = pick(vibe.subs, index + 2 + Math.floor(index / 3))
    const tag = pick(vibe.tags, index)
    const nameBase = pick(vibe.names, index + Math.floor(index / 11))
    const name = `${nameBase} ${builder.label} · ${String(index + 1).padStart(2, '0')}`

    const elements = builder.build({
      w: size.w,
      h: size.h,
      pad,
      colors: palette.colors,
      vibe,
      hook,
      sub1,
      sub2,
      tag,
      index,
      aspect,
    })

    templates.push({
      id: `gen-${vibe.key}-${index + 1}`,
      name,
      description: `${builder.style} · ${aspect} · endless ${category} design`,
      category,
      style: pick(vibe.styles, index + Math.floor(index / 9)),
      aspectRatio: aspect,
      background: palette.background,
      media: mediaFor(vibe, index),
      elements,
      layoutPreview: {
        colors: palette.colors,
        shapeCount: elements.filter((el) => el.type === 'shape').length,
        textLines: elements.filter((el) => el.type === 'text').slice(0, 3).map((el) => el.text || ''),
      },
    })
  }

  return templates
}
