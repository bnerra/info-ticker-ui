/* eslint-disable @typescript-eslint/no-explicit-any */
import TeamBadge from '../../../Components/NHL/TeamBadge'
import { formatGameDate, formatLocalTime, formatRecord, homeBadgeNeedsSecondary } from '../../../utils/nhlFormat'

const textColor = '#f5f7fa'

const NHLUpcomingGameCard = (values: any) => {
  const gameData = values.values

  if (!gameData) {
    return <div>Loading</div>
  }

  const { away, home } = gameData

  const renderTeam = (team: any, useSecondary = false) => (
    <div style={{ display: 'grid', gridTemplateRows: '1.8fr 1fr', alignContent: 'center', backgroundColor: '#1a222c' }}>
      <div style={{ alignContent: 'end' }}>
        <TeamBadge abbreviation={team.abbreviation} useSecondary={useSecondary} fontSize='110px' />
      </div>
      <div style={{ alignContent: 'center', fontSize: '50px', fontFamily: 'sans-serif', color: textColor }}>
        ({formatRecord(team.record)})
      </div>
    </div>
  )

  return (
    <div className='nhl-game-upcoming' style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1.5fr', height: '100%' }}>
      {renderTeam(away)}

      {/* DATE / @ / TIME */}
      <div style={{ display: 'grid', rowGap: '60px', alignContent: 'center', backgroundColor: '#1a222c', fontFamily: 'Rajdhani', color: textColor }}>
        <p style={{ fontSize: '50px' }}>{formatGameDate(gameData.gameDate)}</p>
        <p style={{ fontSize: '65px' }}>@</p>
        {/* startTime is UTC; formatLocalTime converts it to the screen's time zone */}
        <p style={{ fontSize: '60px' }}>{formatLocalTime(gameData.startTime)}</p>
      </div>

      {renderTeam(home, homeBadgeNeedsSecondary(away.abbreviation, home.abbreviation))}
    </div>
  )
}

export default NHLUpcomingGameCard
