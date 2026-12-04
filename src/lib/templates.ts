/**
 * Apply a template to a new project: creates a real, editable, persisted
 * project whose canvas, background and elements match the gallery preview.
 */

import type { Clip, Project, ProjectElement, Template } from './types'
import { newProject, saveProject, ASPECT_RATIOS } from './projects'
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
