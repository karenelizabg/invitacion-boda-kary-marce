import { useEffect, useState } from 'react'
import { invitation } from '@/data'
import { sectionRegistry } from '@/sections'
import Envelope from '@/components/Envelope/Envelope'
import MusicPlayer from '@/components/MusicPlayer/MusicPlayer'
import { useAudio } from '@/hooks/useAudio'

export default function App() {
  const { envelope, music, couple, sections } = invitation
  const [introDone, setIntroDone] = useState(!envelope.enabled)
  const audio = useAudio(music)

  // Mientras el sobre está cerrado no se puede hacer scroll.
  useEffect(() => {
    document.body.classList.toggle('is-locked', !introDone)
    return () => document.body.classList.remove('is-locked')
  }, [introDone])

  // Sin sobre, la música no puede iniciar sola (los navegadores lo bloquean): el botón flotante la activa.
  const handleOpen = () => {
    if (music.enabled) audio.play()
  }

  return (
    <>
      {!introDone && <Envelope config={envelope} couple={couple} onOpen={handleOpen} onDone={() => setIntroDone(true)} />}

      <main>
        {sections
          .filter((s) => s.enabled)
          .map((s, i) => {
            const Component = sectionRegistry[s.type]
            if (!Component) {
              if (import.meta.env.DEV) console.warn(`[invitación] Sección desconocida: "${s.type}"`)
              return null
            }
            return <Component key={`${s.type}-${i}`} data={invitation} {...s.props} />
          })}
      </main>

      <MusicPlayer audio={audio} music={music} />
    </>
  )
}
