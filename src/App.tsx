import { useEffect, useState, type JSX } from 'react'
import './App.css'
import { useLiveGames } from './hooks/useLiveGames'
import MLBView from './Views/MLBView'
import NHLView from './Views/NHLView'

type Sport = 'mlb' | 'nhl'

const SPORTS: { key: Sport; label: string }[] = [
  { key: 'mlb', label: 'MLB' },
  { key: 'nhl', label: 'NHL' }
]

const App = () => {
  const {
    games,
    connected,
    ageSeconds
  } = useLiveGames()

  const DESIGN_WIDTH = 1024
  const DESIGN_HEIGHT = 600

  const [scale, setScale] = useState(1)

  const [selectedSport, setSelectedSport] = useState<Sport>(() => {
    const stored = localStorage.getItem('selectedSport')
    const isValid = SPORTS.some((sport) => sport.key === stored)
    return isValid ? (stored as Sport) : 'nhl'
  })

  useEffect(() => {
    localStorage.setItem('selectedSport', selectedSport)
  }, [selectedSport])

  useEffect(() => {
    const updateScale = () => {
      const scaleX = window.innerWidth / DESIGN_WIDTH
      const scaleY = window.innerHeight / DESIGN_HEIGHT
      setScale(Math.min(scaleX, scaleY))
    }

    updateScale()
    window.addEventListener('resize', updateScale)

    return () => window.removeEventListener('resize', updateScale)
  }, [])

  console.log({connected, games, ageSeconds})

  if (!games) {
    return null
  }

  const statusHealth = ageSeconds &&
    (ageSeconds < 60
      ? 'good'
      : ageSeconds < 240
      ? 'warning'
      : 'error')

  const localTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })

  const localDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })

  const VIEWS: Record<Sport, JSX.Element> = {
    mlb: <MLBView games={games} />,
    nhl: <NHLView games={games.nhl} />
  }

  return (
    <div
      style={{
        width: DESIGN_WIDTH,
        height: DESIGN_HEIGHT,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        position: 'absolute'
      }}
    >
      <div className='container' style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
        <div style={{ fontSize: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', backgroundColor: '#1a222c', height: '50px', flexShrink: 0, alignContent: 'center'}}>
          <div style={{ display: 'flex', gap: '8px', paddingLeft: '12px' }}>
            {SPORTS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSelectedSport(key)}
                style={{
                  padding: '4px 16px',
                  borderRadius: '4px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: selectedSport === key ? '#3a5a8c' : '#2a333f',
                  color: 'white',
                  fontSize: '14px'
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <p style={{paddingTop: '4px'}}>{localDate} {`\u00B7`} {localTime}</p>
          <div className='api-status'>
            <div className={`status-dot ${statusHealth}`}></div>
            <span>{ageSeconds}s</span>
          </div>
        </div>

        {VIEWS[selectedSport]}
      </div>
    </div>
  )
}

export default App
