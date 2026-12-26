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

type PrimaryView = 'inProgress' | 'concluded' | 'upcoming'

interface NHLViewProps {
  games: any // games.nhl from the SSE payload (undefined before the first message)
}

const MIN_PRIMARY_MS = 20000
const SECONDARY_ROTATION_MS = 9000
const SECONDARY_HEIGHT = '170px'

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

  // Only rotate through views that actually have a game to show.
  const rotatingPrimaryModules: PrimaryView[] = []
  if (games?.nhlLastGame) rotatingPrimaryModules.push('concluded')
  if (games?.nhlNextGame) rotatingPrimaryModules.push('upcoming')

  const currentPrimaryModule: PrimaryView | undefined =
    isGameInProgress
      ? 'inProgress'
      : rotatingPrimaryModules[primaryRotationIndex % rotatingPrimaryModules.length]

  const PRIMARY_COMPONENTS: Record<PrimaryView, JSX.Element> = {
    inProgress: <NHLCurrentGame values={games?.nhlCurrentGame} />,
    concluded: <NHLConcludedGameCard values={games?.nhlLastGame} />,
    upcoming: <NHLUpcomingGameCard values={games?.nhlNextGame} />
  }

  // Stats come from the live game while one is on, otherwise the last game
  // (the API decides which). Any module without data is left out.
  const statModules = [
    games?.periodByPeriod && (
      <PeriodByPeriod
        key='periods'
        awayTeam={games.periodByPeriod.away}
        homeTeam={games.periodByPeriod.home}
        labels={games.periodByPeriod.labels}
      />
    ),
    ...(games?.scoringSummary ?? []).map((page: any, index: number) => (
      <PositionLeaders
        key={`scoring-${index}`}
        leftSidePlayers={page.away}
        rightSidePlayers={page.home}
      />
    )),
    games?.forwardLeaders && (
      <PositionLeaders
        key='forwards'
        leftSidePlayers={games.forwardLeaders.away}
        rightSidePlayers={games.forwardLeaders.home}
      />
    ),
    games?.defenseLeaders && (
      <PositionLeaders
        key='defense'
        leftSidePlayers={games.defenseLeaders.away}
        rightSidePlayers={games.defenseLeaders.home}
      />
    ),
    games?.goalieSummary && (
      <PositionLeaders
        key='goalies'
        leftSidePlayers={games.goalieSummary.away}
        rightSidePlayers={games.goalieSummary.home}
      />
    )
  ].filter(Boolean) as JSX.Element[]

  const upcomingModules = [
    games?.hotSkaters && (
      <PositionLeaders
        key='hot-skaters'
        leftSidePlayers={games.hotSkaters.away}
        rightSidePlayers={games.hotSkaters.home}
      />
    ),
    games?.goalieMatchup && (
      <PositionLeaders
        key='goalie-matchup'
        stacked
        leftSidePlayers={games.goalieMatchup.away}
        rightSidePlayers={games.goalieMatchup.home}
      />
    ),
    games?.centralStandings && (
      <DivisionStrip key='central' teams={games.centralStandings} />
    )
  ].filter(Boolean) as JSX.Element[]

  const secondaryModules = currentPrimaryModule === 'upcoming' ? upcomingModules : statModules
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

  const PrimaryComponent = currentPrimaryModule
    ? PRIMARY_COMPONENTS[currentPrimaryModule]
    : <div style={{ flex: 1, alignContent: 'center' }}>Loading NHL data…</div>

  // Guard against an empty list: index % 0 is NaN, which would pick undefined.
  const SecondaryComponent = secondaryModules.length
    ? secondaryModules[currentSecondaryIndex % secondaryModules.length]
    : null

  // Live game normally. Falls back to the last game so the dev test has abbreviations.
  const scoreGame = games?.nhlCurrentGame ?? games?.nhlLastGame

  return (
    <>
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {PrimaryComponent}
      </div>
      {SecondaryComponent && (
        <div style={{ flexShrink: 0, height: SECONDARY_HEIGHT }}>
          {SecondaryComponent}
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
