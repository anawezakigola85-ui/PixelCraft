/**
 * Apply a template to a new project: creates a real, editable, persisted
 * project whose canvas, background and elements match the gallery preview.
 */

import type { AspectRatio, Clip, Project, ProjectElement, Template, TemplateMedia } from './types'
import type { StockMedia } from './stockMedia'
import { newProject, saveProject, ASPECT_RATIOS } from './projects'
import { resolveTemplateMusic } from '../data/templateMusic'
import { useProjects } from '../store/projectsStore'
import { useAuth } from '../store/authStore'
import { useEditor } from '../store/editor'
import { v4 } from '../store/ids'
import { navigate } from '../app/Router'

export async function applyTemplate(template: Template): Promise<Project> {
  const project = newProject(
    template.name,
    'social',
    template.aspectRatio,
    useAuth.getState().session?.userId,
  )
  const size = ASPECT_RATIOS[template.aspectRatio]

  const elements: ProjectElement[] = template.elements.map((el, index) => ({
    ...el,
    id: v4(),
    name: el.type === 'text' ? `Text: ${(el.text || '').slice(0, 18)}` : `Shape ${index + 1}`,
    z: (el.z || index + 1) * 10,
    locked: false,
    hidden: false,
  })) as ProjectElement[]

  // Put the template artwork on the real timeline too, so trimming, preview,
  // save/reload and video export all see the same photo or clip.
  const media = template.media
  const clips: Clip[] = media
    ? [{
        id: v4(),
        trackId: media.kind === 'video' ? 'track-video' : 'track-overlay',
        start: 0,
        duration: 6,
        name: template.name,
        src: media.src,
        params: {
          transition: 'fade',
          fadeIn: 0.45,
          fadeOut: 0.45,
          muted: true,
          poster: media.poster,
          mediaTitle: media.title,
          mediaCredit: `${media.creator} · ${media.license}`,
        },
      }]
    : []

  // Every template also opens with its real, licensed soundtrack on the Audio
  // track. The credit stays in the clip params so it can be shown in Studio.
  const music = template.music || resolveTemplateMusic(template)
  clips.push({
    id: v4(),
    trackId: 'track-audio',
    start: 0,
    duration: 6,
    name: music.title,
    src: music.src,
    params: {
      kind: 'music',
      volume: 0.7,
      fadeIn: 0.6,
      fadeOut: 0.9,
      musicTitle: music.title,
      musicCredit: `${music.creator} · ${music.license}`,
      musicLicense: music.license,
      musicLicenseUrl: music.licenseUrl,
      musicSource: music.sourceUrl,
      musicMood: music.mood,
    },
  })

  const seeded: Project = {
    ...project,
    background: template.background || '#090A0F',
    canvasWidth: size.w,
    canvasHeight: size.h,
    elements,
    clips,
    media: template.media,
    updatedAt: Date.now(),
  }

  // Persist first — the editor loads the project from IndexedDB by id.
  await saveProject(seeded)

  useProjects.setState({
    current: seeded,
    projects: [seeded, ...useProjects.getState().projects.filter((p) => p.id !== seeded.id)],
  })
  useEditor.setState({
    selectedProjectId: seeded.id,
    selectedElementId: undefined,
    elements,
    clips,
  })

  // Open the applied template in Pro Studio, where the real media, layers and
  // timeline actually live.
  navigate('/workspace')
  return seeded
}

/** Landscape, portrait or square canvas that fits the chosen stock media. */
function aspectForMedia(media: StockMedia): AspectRatio {
  const width = Number(media.width) || 0
  const height = Number(media.height) || 0
  if (width > 0 && height > 0) {
    if (height > width * 1.15) return '9:16'
    if (width > height * 1.15) return '16:9'
    return '1:1'
  }
  return media.kind === 'video' ? '9:16' : '16:9'
}

/**
 * Start a real Studio project from a stock photo or video.
 *
 * The clip is placed on the matching timeline track, so preview, trimming and
 * export work immediately, and the creator/licence travel with the project.
 */
export async function createProjectFromStock(media: StockMedia): Promise<Project> {
  const aspectRatio = aspectForMedia(media)
  const size = ASPECT_RATIOS[aspectRatio]
  const project = newProject(
    (media.title || 'Stock media').slice(0, 80),
    'social',
    aspectRatio,
    useAuth.getState().session?.userId,
  )

  const duration = media.kind === 'video'
    ? Math.min(Math.max(Number(media.duration) || 6, 3), 30)
    : 5

  const clip: Clip = {
    id: v4(),
    trackId: media.kind === 'video' ? 'track-video' : 'track-overlay',
    start: 0,
    duration,
    name: media.title,
    src: media.src,
    params: {
      transition: 'fade',
      fadeIn: 0.35,
      fadeOut: 0.35,
      muted: true,
      poster: media.poster,
      mediaTitle: media.title,
      mediaCredit: `${media.creator} · ${media.license}`,
      mediaSource: media.sourceUrl,
    },
  }

  const templateMedia: TemplateMedia = {
    kind: media.kind,
    src: media.src,
    poster: media.poster,
    title: media.title,
    creator: media.creator,
    license: media.license,
    licenseUrl: media.licenseUrl,
    sourceUrl: media.sourceUrl,
  }

  const seeded: Project = {
    ...project,
    background: '#090A0F',
    canvasWidth: size.w,
    canvasHeight: size.h,
    elements: [],
    clips: [clip],
    media: templateMedia,
    updatedAt: Date.now(),
  }

  await saveProject(seeded)

  useProjects.setState({
    current: seeded,
    projects: [seeded, ...useProjects.getState().projects.filter((p) => p.id !== seeded.id)],
  })
  useEditor.setState({
    selectedProjectId: seeded.id,
    selectedElementId: undefined,
    elements: [],
    clips: [clip],
  })

  navigate('/workspace')
  return seeded
}
