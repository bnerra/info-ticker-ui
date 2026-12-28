import TeamBadge from './TeamBadge'

interface PenaltyDetail {
  playerName: string
  sweaterNumber: number
  teamAbbrev: string
  timeRemaining: string
  infraction: string
  duration: number
  drawnBy: string | null
}

const PowerPlayDetails = ({ penalties }: { penalties: PenaltyDetail[] }) => (
  <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '10px', padding: '0 28px', backgroundColor: '#1a222c', boxSizing: 'border-box' }}>
    {penalties.map((p) => (
      <div key={`${p.teamAbbrev}-${p.sweaterNumber}`} style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <TeamBadge abbreviation={p.teamAbbrev} fontSize='26px' padding='0 8px' />

        <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '34px', color: '#f5f7fa' }}>
          #{p.sweaterNumber} {p.playerName}
        </span>

        <span style={{ flex: 1, fontFamily: 'inter', fontSize: '24px', color: '#cfcfcf' }}>
          {p.infraction} ({p.duration} min){p.drawnBy ? ` · Drawn by ${p.drawnBy}` : ''}
        </span>

        <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '40px', color: '#FCB514' }}>
          {p.timeRemaining}
        </span>
      </div>
    ))}
  </div>
)

export default PowerPlayDetails