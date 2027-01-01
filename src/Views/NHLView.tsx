/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, type JSX } from 'react'
import NHLCurrentGame from '../Modules/Sports/NHL/NHLCurrentGame'
import NHLConcludedGameCard from '../Modules/Sports/NHL/NHLConcludedGame'
import NHLUpcomingGameCard from '../Modules/Sports/NHL/NHLUpcomingGameCard'
import PeriodByPeriod from '../Components/NHL/PeriodByPeriod'
import PositionLeaders from '../Components/NHL/ForwardLeaders'
import GoalOverlay from '../Modules/Sports/NHL/GoalOverlay'
import { useGoalAlert } from '../hooks/useGoalAlert'
import DivisionStrip from '../Components/NHL/DivisionStrip'
import SecondaryFrame from '../Components/NHL/SecondaryFrame'
import PowerPlayDetails from '../Components/NHL/PowerPlayDetails'
import LoadingState from '../Components/LoadingState'

type PrimaryView = 'inProgress' | 'concluded' | 'upcoming'

interface SecondaryModule {
  key: string
  label: string
  showBadges?: boolean
  element: JSX.Element
}

interface NHLViewProps {
  games: any // games.nhl from the SSE payload (undefined before the first message)
}

const MIN_PRIMARY_MS = 20000
const SECONDARY_ROTATION_MS = 9000
const SECONDARY_HEIGHT = '188px'

// Dev-only: set to true to fake a goal 3 seconds after load.
// import.meta.env.DEV is false in production builds, so this can't leak.
const TEST_GOAL_ALERT = import.meta.env.DEV && false

const MOCK_GOAL = {
  eventId: -1,
  teamAbbrev: 'STL',
  isHome: true,
  scorer: 'J. Snuggerud',
  goalsToDate: 18,
  assists: [{ name: 'R. Thomas', assistsToDate: 29 }],
  periodLabel: '2ND',
  timeInPeriod: '19:52',
  strength: 'pp',
  goalModifier: 'none',
  shotType: 'snap',
  awayScore: 2,
  homeScore: 4,
  isShootoutWinner: false
}

const NHLView = ({ games }: NHLViewProps) => {
  const [primaryRotationIndex, setPrimaryRotationIndex] = useState(0)
  const [currentSecondaryIndex, setCurrentSecondaryIndex] = useState(0)
  const [mockGoals, setMockGoals] = useState<any[] | null>(null)

  useEffect(() => {
    if (!TEST_GOAL_ALERT) return

    setMockGoals([]) // "live game, 0–0"
    const timer = setTimeout(() => setMockGoals([MOCK_GOAL]), 3000)

    return () => clearTimeout(timer)
  }, [])

  const activeGoal = useGoalAlert(TEST_GOAL_ALERT ? mockGoals : games?.liveGoals)

  const isGameInProgress = games?.viewStatus === 'inProgress'
  // const isGameInProgress = true // TEMP: games?.viewStatus === 'inProgress'

  // Only rotate through views that actually have a game to show.
  const rotatingPrimaryModules: PrimaryView[] = []
  if (games?.nhlLastGame) rotatingPrimaryModules.push('concluded')
  if (games?.nhlNextGame) rotatingPrimaryModules.push('upcoming')

  const currentPrimaryModule: PrimaryView | undefined =
    isGameInProgress
      ? 'inProgress'
      : rotatingPrimaryModules[primaryRotationIndex % rotatingPrimaryModules.length]

  const PRIMARY_COMPONENTS: Record<PrimaryView, JSX.Element> = {
    inProgress: <NHLCurrentGame values={games?.nhlCurrentGame} powerPlay={games?.powerPlay} />,
    // inProgress: (
    //   <NHLCurrentGame
    //     values={games?.nhlCurrentGame ?? games?.nhlLastGame} /* TEMP: fallback */
    //     powerPlay={{ teamAbbrev: 'STL', strength: '5v4', timeRemaining: '01:10', secondsRemaining: 70 }} /* TEMP: real value is games?.powerPlay */
    //   />
    // ),
    concluded: <NHLConcludedGameCard values={games?.nhlLastGame} />,
    upcoming: <NHLUpcomingGameCard values={games?.nhlNextGame} />
  }

  // Stats come from the live game while one is on, otherwise the last game
  // (the API decides which). Any module without data is left out.
  const statModules = [
    games?.periodByPeriod && {
      key: 'periods',
      label: 'PERIODS',
      showBadges: false,
      element: (
        <PeriodByPeriod
          awayTeam={games.periodByPeriod.away}
          homeTeam={games.periodByPeriod.home}
          labels={games.periodByPeriod.labels}
        />
      )
    },
    ...(games?.scoringSummary ?? []).map((page: any, index: number, pages: any[]) => ({
      key: `scoring-${index}`,
      label: pages.length > 1 ? `SCORING ${index + 1}/${pages.length}` : 'SCORING',
      showBadges: true,
      element: <PositionLeaders leftSidePlayers={page.away} rightSidePlayers={page.home} />
    })),
    games?.forwardLeaders && {
      key: 'forwards',
      label: 'FORWARDS',
      showBadges: true,
      element: (
        <PositionLeaders
          leftSidePlayers={games.forwardLeaders.away}
          rightSidePlayers={games.forwardLeaders.home}
        />
      )
    },
    games?.defenseLeaders && {
      key: 'defense',
      label: 'DEFENSE',
      showBadges: true,
      element: (
        <PositionLeaders
          leftSidePlayers={games.defenseLeaders.away}
          rightSidePlayers={games.defenseLeaders.home}
        />
      )
    },
    games?.goalieSummary && {
      key: 'goalies',
      label: 'GOALIES',
      showBadges: true,
      element: (
      <PositionLeaders
        leftSidePlayers={games.goalieSummary.away}
        rightSidePlayers={games.goalieSummary.home}
      />
    )}
  ].filter(Boolean) as SecondaryModule[]

  const upcomingModules = [
    games?.hotSkaters && {
      key: 'hot-skaters',
      label: 'LAST 5 GAMES',
      showBadges: true,
      element: (
        <PositionLeaders
          leftSidePlayers={games.hotSkaters.away}
          rightSidePlayers={games.hotSkaters.home}
        />
      )
    },
    games?.goalieMatchup && {
      key: 'goalie-matchup',
      label: 'SEASON GOALIES',
      showBadges: true,
      element: (
        <PositionLeaders
          stacked
          leftSidePlayers={games.goalieMatchup.away}
          rightSidePlayers={games.goalieMatchup.home}
        />
      )
    },
    games?.centralStandings && {
      key: 'central',
      label: 'CENTRAL',
      showBadges: false,
      element: (
        <DivisionStrip teams={games.centralStandings} />
      )
    }
  ].filter(Boolean) as SecondaryModule[]

  // TEMP: fake power play for testing
  // const TEMP_PP = { teamAbbrev: 'STL', strength: '5v4', timeRemaining: '01:10', secondsRemaining: 70 }
  // const TEMP_PP_DETAILS = [
  //   { playerName: 'A. Fox', sweaterNumber: 23, teamAbbrev: 'NYR', timeRemaining: '1:10', infraction: 'Roughing', duration: 2, drawnBy: 'M. McTavish' },
  //   { playerName: 'S. Morrow', sweaterNumber: 60, teamAbbrev: 'NYR', timeRemaining: '0:42', infraction: 'Interference', duration: 2, drawnBy: null }
  // ]

  // const powerPlayModule: SecondaryModule | null =
  // isGameInProgress && TEMP_PP && TEMP_PP_DETAILS // TEMP: games?.powerPlay && games?.powerPlayDetails
  //   ? {
  //       key: 'power-play',
  //       label: TEMP_PP.strength === '5v4' ? 'POWER PLAY' : `POWER PLAY · ${TEMP_PP.strength}`, // TEMP
  //       element: <PowerPlayDetails penalties={TEMP_PP_DETAILS} /> // TEMP
  //     }
  //   : null
  const powerPlayModule: SecondaryModule | null =
    isGameInProgress && games?.powerPlay && games?.powerPlayDetails
      ? {
          key: 'power-play',
          label: games.powerPlay.strength === '5v4' ? 'POWER PLAY' : `POWER PLAY · ${games.powerPlay.strength}`,
          element: <PowerPlayDetails penalties={games.powerPlayDetails} />
        }
      : null

  const secondaryModules = powerPlayModule
    ? [powerPlayModule]
    : currentPrimaryModule === 'upcoming' ? upcomingModules : statModules

  const primaryDuration = Math.max(MIN_PRIMARY_MS, secondaryModules.length * SECONDARY_ROTATION_MS)

  useEffect(() => {
    if (isGameInProgress) return

    const timer = setTimeout(() => {
      setPrimaryRotationIndex((prevIndex) => prevIndex + 1)
    }, primaryDuration)

    return () => clearTimeout(timer)
  }, [isGameInProgress, primaryRotationIndex, primaryDuration])

  useEffect(() => {
    setCurrentSecondaryIndex(0)

    const interval = setInterval(() => {
      setCurrentSecondaryIndex((prevIndex) => prevIndex + 1)
    }, SECONDARY_ROTATION_MS)

    return () => clearInterval(interval)
  }, [currentPrimaryModule])

  // const PrimaryComponent = currentPrimaryModule
  //   ? PRIMARY_COMPONENTS[currentPrimaryModule]
  //   : <LoadingState message='Loading NHL data…' />

  const PrimaryComponent = currentPrimaryModule
    ? PRIMARY_COMPONENTS[currentPrimaryModule]
    : <div className='loading-message' style={{ flex: 1, alignContent: 'center', backgroundColor: '#1a222c' }}>No NHL games scheduled</div>

  // Guard against an empty list: index % 0 is NaN, which would pick undefined.
  // const SecondaryComponent = secondaryModules.length
  //   ? secondaryModules[currentSecondaryIndex % secondaryModules.length]
  //   : null

  // Live game normally. Falls back to the last game so the dev test has abbreviations.
  const scoreGame = games?.nhlCurrentGame ?? games?.nhlLastGame

  const secondaryGame = currentPrimaryModule === 'upcoming'
    ? games?.nhlNextGame
    : games?.nhlCurrentGame ?? games?.nhlLastGame

  const currentSecondary = secondaryModules.length
    ? secondaryModules[currentSecondaryIndex % secondaryModules.length]
    : null

  if (!games) {
    return <LoadingState message='Loading NHL data…' />
  }

  return (
    <>
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {PrimaryComponent}
      </div>
      {currentSecondary && (
        <div style={{ flexShrink: 0, height: SECONDARY_HEIGHT }}>
          <SecondaryFrame
            key={currentSecondary.key}
            label={currentSecondary.label}
            awayAbbr={currentSecondary.showBadges ? secondaryGame?.away.abbreviation : undefined}
            homeAbbr={currentSecondary.showBadges ? secondaryGame?.home.abbreviation : undefined}
          >
            {currentSecondary.element}
          </SecondaryFrame>
        </div>
      )}
      {activeGoal && (
        <GoalOverlay
          key={activeGoal.eventId}
          goal={activeGoal}
          awayAbbr={scoreGame?.away.abbreviation}
          homeAbbr={scoreGame?.home.abbreviation}
          celebrate={activeGoal.teamAbbrev === 'STL'}
        />
      )}
    </>
  )
}

export default NHLView
