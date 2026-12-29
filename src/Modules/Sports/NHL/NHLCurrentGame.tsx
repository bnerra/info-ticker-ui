/* eslint-disable @typescript-eslint/no-explicit-any */
import TeamBadge from '../../../Components/NHL/TeamBadge'
import { formatPeriod, homeBadgeNeedsSecondary } from '../../../utils/nhlFormat'

const textColor = '#f5f7fa'
const subTextColor = '#cfcfcf'

const NHLCurrentGame = ({ values: gameData, powerPlay }: any) => {
  if (!gameData) {
    return <div>Loading</div>
  }

  const { away, home, clock, periodDescriptor } = gameData

  const isIntermission = clock?.inIntermission
  const period = formatPeriod(periodDescriptor)

  const renderTeam = (team: any, useSecondary = false) => (
    <div style={{ display: 'grid', gridTemplateRows: '1.4fr 1.6fr 0.6fr', backgroundColor: '#1a222c' }}>
      <div style={{ alignContent: 'center' }}>
        <TeamBadge abbreviation={team.abbreviation} useSecondary={useSecondary} />
      </div>
      <div style={{ alignContent: 'center', fontSize: '150px', fontFamily: 'sans-serif', color: textColor }}>
        {team.score ?? 0}
      </div>
      <div style={{ alignSelf: 'end', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '14px', fontSize: '40px', fontFamily: 'inter', color: subTextColor }}>
        <span>SOG {team.sog ?? 0}</span>

        {powerPlay?.teamAbbrev === team.abbreviation && (
          <span style={{ backgroundColor: '#FCB514', color: '#1a222c', fontFamily: 'Rajdhani', fontWeight: 700, padding: '4px 12px', borderRadius: '6px' }}>
            {powerPlay.strength === '5v4' ? 'PP' : powerPlay.strength} {powerPlay.timeRemaining.replace(/^0/, '')}
          </span>
        )}
      </div>
    </div>
  )

  return (
    <div className='nhl-game-in-progress' style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1.5fr', height: '100%' }}>
      {renderTeam(away)}

      {/* PERIOD + CLOCK */}
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr 1fr', alignItems: 'center', backgroundColor: '#1a222c', fontFamily: 'Rajdhani', color: textColor }}>
        <div className='live-dot-container' style={{ justifyContent: 'center' }}>
          <div className='live-dot' />
          <span style={{ fontWeight: 'bold', color: 'white', fontSize: '28px' }}>LIVE</span>
        </div>
        <p style={{ fontSize: '63px', whiteSpace: 'nowrap' }}>
          {isIntermission ? `END ${period}` : period}
        </p>
        <p style={{ fontSize: '60px', whiteSpace: 'nowrap' }}>
          {isIntermission ? `INT ${clock?.timeRemaining ?? ''}` : clock?.timeRemaining}
        </p>
      </div>

      {renderTeam(home, homeBadgeNeedsSecondary(away.abbreviation, home.abbreviation))}
    </div>
  )
}

export default NHLCurrentGame
