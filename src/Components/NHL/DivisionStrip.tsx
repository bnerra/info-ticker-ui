import { Fragment } from 'react'
import TeamBadge from './TeamBadge'
import { getNhlTeam } from '../../utils/nhlFormat'

interface DivisionTeam {
  rank: number
  abbreviation: string
  points: number
  gamesPlayed: number
  wildcardSpot: number | null
}

interface DivisionStripProps {
  teams: DivisionTeam[]
  highlight?: string
}

const PLAYOFF_LINE = 3

const subText = { fontFamily: 'inter', fontSize: '18px', color: '#9aa4b1' }

const DivisionStrip = ({ teams, highlight = 'STL' }: DivisionStripProps) => {
  const highlightColor = getNhlTeam(highlight)?.secondaryColor ?? '#f5f7fa'

  return (
    <div style={{ display: 'flex', height: '100%', padding: '10px 12px', gap: '6px', backgroundColor: '#1a222c', boxSizing: 'border-box' }}>
      {teams.map((team) => {
        const isHighlight = team.abbreviation === highlight

        return (
          <Fragment key={team.abbreviation}>
            {team.rank === PLAYOFF_LINE + 1 && (
              <div style={{ borderLeft: '2px dashed #5e6b7a' }} />
            )}

            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              borderRadius: '8px',
              backgroundColor: isHighlight ? '#2a3a55' : 'transparent',
              outline: isHighlight ? `3px solid ${highlightColor}` : 'none'
            }}>
              <div style={subText}>
                {team.rank}{team.wildcardSpot ? ` · WC${team.wildcardSpot}` : ''}
              </div>
              <TeamBadge abbreviation={team.abbreviation} fontSize='34px' padding='0 10px' />
              <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '40px', color: '#f5f7fa', lineHeight: 1 }}>
                {team.points}
              </div>
              <div style={subText}>{team.gamesPlayed} GP</div>
            </div>
          </Fragment>
        )
      })}
    </div>
  )
}

export default DivisionStrip