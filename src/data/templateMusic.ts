/**
 * Real, licensed music for templates.
 *
 * CapCut templates open with a soundtrack instead of silence. Every track here
 * is a real MP3 hosted by Wikimedia Commons with a Creative Commons licence and
 * a source page, so the credit travels with the template into Studio and into
 * the exported video. Tracks are chosen deterministically from the template's
 * topic, which means a coffee template keeps its lo-fi track forever while a
 * fitness template keeps its energetic one.
 */

import type { Template, TemplateAudio } from '../lib/types'

const CC_BY_3 = 'https://creativecommons.org/licenses/by/3.0/'
const CC_BY_4 = 'https://creativecommons.org/licenses/by/4.0/'
const CC_BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/'
const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/'

function commonsPage(file: string) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%20/g, '_')}`
}

interface TrackDefinition extends TemplateAudio {
  genre: string
  moods: string[]
}

/**
 * Verified Commons files: each URL answers with `audio/mpeg` and
 * `Access-Control-Allow-Origin: *`, so it plays in the gallery and can be
 * fetched by FFmpeg.wasm during export.
 */
const TRACKS: TrackDefinition[] = [
  {
    title: 'Lofi by Caden Currie',
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Lofi_by_Caden_Currie.mp3',
    creator: 'Caden Currie',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Lofi by Caden Currie.mp3'),
    genre: 'Lo-fi',
    moods: ['coffee', 'study', 'calm', 'night'],
  },
  {
    title: 'Lo-fi by PetroVenus',
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Lo-fi_by_PetroVenus.mp3',
    creator: 'PetroVenus',
    license: 'CC BY-SA 3.0',
    licenseUrl: CC_BY_SA_3,
    sourceUrl: commonsPage('Lo-fi by PetroVenus.mp3'),
    genre: 'Lo-fi',
    moods: ['coffee', 'study', 'calm'],
  },
  {
    title: 'Upbeat Forever',
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Upbeat_Forever_%28ISRC_USUAN1500063%29.mp3',
    creator: 'Kevin MacLeod',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Upbeat Forever (ISRC USUAN1500063).mp3'),
    genre: 'Upbeat',
    moods: ['party', 'fitness', 'dance'],
  },
  {
    title: 'Hep Cats',
    src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Hep_Cats_%28ISRC_USUAN1500022%29.mp3',
    creator: 'Kevin MacLeod',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Hep Cats (ISRC USUAN1500022).mp3'),
    genre: 'Swing jazz',
    moods: ['city', 'business', 'food'],
  },
  {
    title: 'Happy Alley',
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Happy_Alley_%28ISRC_USUAN1100482%29.mp3',
    creator: 'Kevin MacLeod',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Happy Alley (ISRC USUAN1100482).mp3'),
    genre: 'Happy acoustic',
    moods: ['food', 'travel', 'party'],
  },
  {
    title: 'Inspiring Advertising',
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Rafael_Krux_-_Inspiring_Advertising_-_Upbeat_Summer_Corporate_%28cc-by%29_%28filmmusic%29.mp3',
    creator: 'Rafael Krux',
    license: 'CC BY 4.0',
    licenseUrl: CC_BY_4,
    sourceUrl: commonsPage('Rafael Krux - Inspiring Advertising - Upbeat Summer Corporate (cc-by) (filmmusic).mp3'),
    genre: 'Corporate uplift',
    moods: ['business', 'promo', 'tech'],
  },
  {
    title: 'Bright New Day',
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Bright_New_Day_by_Sascha_Ende.mp3',
    creator: 'Sascha Ende',
    license: 'CC BY 4.0',
    licenseUrl: CC_BY_4,
    sourceUrl: commonsPage('Bright New Day by Sascha Ende.mp3'),
    genre: 'Ukulele pop',
    moods: ['travel', 'party', 'coffee'],
  },
  {
    title: 'Hop Hip Beat',
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Hop_Hip_Beat_%28Antti_Luode%29.mp3',
    creator: 'Antti Luode',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Hop Hip Beat (Antti Luode).mp3'),
    genre: 'Hip hop',
    moods: ['fashion', 'gaming', 'dance'],
  },
  {
    title: 'Cinematic Pad',
    src: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Cinematic_Pad_%28Antti_Luode%29.mp3',
    creator: 'Antti Luode',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Cinematic Pad (Antti Luode).mp3'),
    genre: 'Cinematic',
    moods: ['cinematic', 'nature', 'calm'],
  },
  {
    title: 'Slowly Twirling',
    src: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Lilo_Sound_-_SlowlyTwirling_%28cc-by%29_%28filmmusic%29.mp3',
    creator: 'Lilo Sound',
    license: 'CC BY 4.0',
    licenseUrl: CC_BY_4,
    sourceUrl: commonsPage('Lilo Sound - SlowlyTwirling (cc-by) (filmmusic).mp3'),
    genre: 'Dreamy',
    moods: ['night', 'cinematic', 'calm'],
  },
  {
    title: 'Summer Day',
    src: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Summer_Day_%28ISRC_USUAN1200083%29.mp3',
    creator: 'Kevin MacLeod',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Summer Day (ISRC USUAN1200083).mp3'),
    genre: 'Summer pop',
    moods: ['travel', 'food', 'coffee'],
  },
  {
    title: 'Thundering Highlands',
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Thundering_Highlands_-_Scottish_Folk_Cinematic_-_by_Sascha_Ende.mp3',
    creator: 'Sascha Ende',
    license: 'CC BY 4.0',
    licenseUrl: CC_BY_4,
    sourceUrl: commonsPage('Thundering Highlands - Scottish Folk Cinematic - by Sascha Ende.mp3'),
    genre: 'Epic folk',
    moods: ['nature', 'cinematic', 'travel'],
  },
  {
    title: 'Jazz Brunch',
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Jazz_Brunch_%28ISRC_USUAN1700074%29.mp3',
    creator: 'Kevin MacLeod',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Jazz Brunch (ISRC USUAN1700074).mp3'),
    genre: 'Jazz',
    moods: ['food', 'coffee', 'business'],
  },
  {
    title: 'Miss You',
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Miss_You_-_PIKASONIC-440600472.mp3',
    creator: 'PIKASONIC',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Miss You - PIKASONIC-440600472.mp3'),
    genre: 'Dance',
    moods: ['dance', 'fashion', 'party'],
  },
  {
    title: 'New Start!',
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/08/New_Start%21_-_PIKASONIC-422729382.mp3',
    creator: 'PIKASONIC',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('New Start! - PIKASONIC-422729382.mp3'),
    genre: 'EDM',
    moods: ['business', 'promo', 'fitness'],
  },
  {
    title: 'Redwood Trail',
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Audionautix-com-ccby-redwoodtrail.mp3',
    creator: 'Jason Shaw (Audionautix)',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Audionautix-com-ccby-redwoodtrail.mp3'),
    genre: 'Acoustic',
    moods: ['nature', 'travel', 'coffee'],
  },
  {
    title: 'Vacation',
    src: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Vacation-tobefree.mp3',
    creator: 'ToBeFree',
    license: 'CC BY-SA 4.0',
    licenseUrl: CC_BY_SA_4,
    sourceUrl: commonsPage('Vacation-tobefree.mp3'),
    genre: 'Piano',
    moods: ['calm', 'study', 'coffee'],
  },
  {
    title: 'Electronic Mayhem',
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Electronic_Mayhem_%28Antti_Luode%29.mp3',
    creator: 'Antti Luode',
    license: 'CC BY 3.0',
    licenseUrl: CC_BY_3,
    sourceUrl: commonsPage('Electronic Mayhem (Antti Luode).mp3'),
    genre: 'Electronic',
    moods: ['gaming', 'tech', 'dance'],
  },
]

/** Topic keywords, checked in order, so every card gets a fitting soundtrack. */
const MOOD_RULES: Array<[string[], string]> = [
  [['coffee', 'cafe', 'latte', 'espresso', 'slow morning', '5am', '5 am'], 'coffee'],
  [['study', 'exam', 'school', 'focus', 'student', 'desk'], 'study'],
  [['night', 'midnight', 'city lights', 'drive'], 'night'],
  [['city', 'urban', 'street', 'walk'], 'city'],
  [['travel', 'trip', 'journey', 'window', 'beach', 'ocean', 'sunset', 'golden hour'], 'travel'],
  [['nature', 'mountain', 'forest', 'trail', 'outdoors', 'hike', 'wild'], 'nature'],
  [['fitness', 'workout', 'gym', 'sport', 'challenge', 'abs', 'health', 'strong'], 'fitness'],
  [['food', 'recipe', 'meal', 'cook', 'restaurant', 'foodie', 'menu', 'bite'], 'food'],
  [['fashion', 'outfit', 'style', 'streetwear', 'beauty', 'skincare', 'grwm', 'glow'], 'fashion'],
  [['business', 'brand', 'pitch', 'report', 'growth', 'corporate', 'resume', 'linkedin', 'founder'], 'business'],
  [['sale', 'promo', 'discount', 'advert', 'ads', 'offer', 'launch', 'app'], 'promo'],
  [['gaming', 'game', 'glitch', 'montage', 'ranked'], 'gaming'],
  [['tech', 'code', 'digital', 'electronic', ' ai '], 'tech'],
  [['cinematic', 'film', 'trailer', 'movie', 'documentary'], 'cinematic'],
  [['party', 'birthday', 'wedding', 'event', 'celebrat', 'dance', 'music', 'beat', 'song', 'lyric'], 'party'],
  [['quote', 'mindset', 'motivat', 'reminder', 'calm', 'story', 'aesthetic'], 'calm'],
]

const CATEGORY_MOODS: Record<string, string> = {
  Music: 'dance',
  Cinematic: 'cinematic',
  Business: 'business',
  Marketing: 'promo',
  Ads: 'promo',
  Sports: 'fitness',
  Travel: 'travel',
  Education: 'study',
  Gaming: 'gaming',
  Fashion: 'fashion',
  Birthday: 'party',
  Event: 'party',
  Motivation: 'calm',
  Quotes: 'calm',
}

function hash(input: string): number {
  let value = 0
  for (let i = 0; i < input.length; i += 1) value = (value * 31 + input.charCodeAt(i)) | 0
  return Math.abs(value)
}

/**
 * Pick a stable licensed track for a template. The same template always gets
 * the same song, even after reloads or when the endless generator creates it
 * again later.
 */
export function resolveTemplateMusic(
  template: Pick<Template, 'id' | 'name' | 'category' | 'style' | 'description'>,
): TemplateAudio {
  const search = `${template.id} ${template.name} ${template.category} ${template.style} ${template.description}`.toLowerCase()
  const generatedVibe = template.id.startsWith('gen-') ? template.id.split('-')[1] : ''

  let mood = generatedVibe
  if (!mood) {
    for (const [keywords, candidate] of MOOD_RULES) {
      if (keywords.some((keyword) => search.includes(keyword))) {
        mood = candidate
        break
      }
    }
  }
  if (!mood) mood = CATEGORY_MOODS[template.category] || ''
  if (!mood) mood = 'party'

  const matching = TRACKS.filter((track) => track.moods.includes(mood))
  const pool = matching.length ? matching : TRACKS
  const picked = pool[hash(`${template.id}|${template.name}`) % pool.length]

  return {
    title: picked.title,
    src: picked.src,
    creator: picked.creator,
    license: picked.license,
    licenseUrl: picked.licenseUrl,
    sourceUrl: picked.sourceUrl,
    mood: picked.genre,
  }
}
