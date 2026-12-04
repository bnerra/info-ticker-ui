/* eslint-disable @typescript-eslint/no-explicit-any */
import TeamBadge from '../../../Components/NHL/TeamBadge'
import { formatFinal, formatGameDate, formatRecord, homeBadgeNeedsSecondary } from '../../../utils/nhlFormat'

const textColor = '#f5f7fa'

const NHLConcludedGameCard = (values: any) => {
  const gameData = values.values

  if (!gameData) {
    return <div>Loading</div>
  }

  const { away, home } = gameData
  const homeSecondary = homeBadgeNeedsSecondary(away.abbreviation, home.abbreviation)

  return (
    <div className='nhl-game-concluded' style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '2fr 1fr 2fr', height: '100%' }}>

      {/* AWAY TEAM INFO */}
      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1.2fr', backgroundColor: '#1a222c' }}>
        <div style={{ display: 'grid', alignContent: 'center', rowGap: '30px' }}>
          <div>
            <TeamBadge abbreviation={away.abbreviation} />
          </div>
          <div style={{ fontSize: '55px', fontFamily: 'sans-serif', color: textColor }}>
            ({formatRecord(away.record)})
          </div>
        </div>
        <div style={{ alignContent: 'center', fontSize: '125px', fontFamily: 'sans-serif', color: textColor }}>
          {away.score}
        </div>
      </div>

      {/* DATE + RESULT */}
      <div style={{ backgroundColor: '#1a222c' }}>
        <div style={{ paddingBottom: '40px', fontSize: '40px', fontFamily: 'Rajdhani', color: textColor, marginTop: '55px' }}>
          <p>{formatGameDate(gameData.gameDate)}</p>
        </div>
        <div style={{ transform: 'rotate(-90deg)', fontSize: '60px', fontFamily: 'Rajdhani', color: textColor, marginTop: '80px', whiteSpace: 'nowrap' }}>
          <p>{formatFinal(gameData.gameOutcome?.lastPeriodType)}</p>
        </div>
      </div>

      {/* HOME TEAM INFO */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2.2fr', backgroundColor: '#1a222c' }}>
        <div style={{ alignContent: 'center', fontSize: '125px', fontFamily: 'sans-serif', color: textColor }}>
          {home.score}
        </div>
        <div style={{ display: 'grid', alignContent: 'center', rowGap: '30px' }}>
          <div>
            <TeamBadge abbreviation={home.abbreviation} useSecondary={homeSecondary} />
          </div>
          <div style={{ fontSize: '55px', fontFamily: 'sans-serif', color: textColor }}>
            ({formatRecord(home.record)})
          </div>
        </div>
      </div>
    </div>
  )
}

export default NHLConcludedGameCard
