import Icon from '@/components/ui/Icon'
import './MusicPlayer.css'

/** Botón flotante para pausar/reanudar la música. */
export default function MusicPlayer({ audio, music }) {
  if (!audio.available) return null
  const label = audio.playing ? 'Pausar música' : 'Reproducir música'
  return (
    <button
      type="button"
      className={`music ${audio.playing ? 'is-playing' : ''}`}
      onClick={audio.toggle}
      aria-label={label}
      title={music.title ? `${music.title} · ${music.artist}` : label}
    >
      <Icon name={audio.playing ? 'pause' : 'music'} size={18} />
    </button>
  )
}
