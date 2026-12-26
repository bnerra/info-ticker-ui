/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import type React from 'react'
import TeamBadge from '../../../Components/NHL/TeamBadge'
import { getNhlTeam } from '../../../utils/nhlFormat'
import './GoalOverlay.css'

const STRENGTH_LABELS: Record<string, string> = {
  pp: 'Power play',
  sh: 'Shorthanded'
}

interface GoalOverlayProps {
  goal: any
  awayAbbr: string
  homeAbbr: string
  celebrate?: boolean
}

const withTotal = (name: string, total: number | null) =>
  total != null ? `${name} (${total})` : name

const GoalOverlay = ({ goal, awayAbbr, homeAbbr, celebrate = false }: GoalOverlayProps) => {
  const team = getNhlTeam(goal.teamAbbrev)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Blues goals: burst confetti from the center of the goal details.
  useEffect(() => {
    if (!celebrate || !canvasRef.current) return

    const fire = confetti.create(canvasRef.current, { resize: true })

    fire({
      particleCount: 150,
      spread: 360,
      startVelocity: 35,
      ticks: 250,
      origin: {
        x: 0.5,
        y: 0.35
      },
      colors: [team?.secondaryColor ?? '#ffffff', '#ffffff']
    })

    return () => fire.reset()
  }, [celebrate])

  const assists = goal.assists.length
    ? 'Assists: ' + goal.assists.map((a: any) => withTotal(a.name, a.assistsToDate)).join(', ')
    : 'Unassisted'

  const details = [
    goal.periodLabel,
    goal.timeInPeriod,
    STRENGTH_LABELS[goal.strength],
    goal.goalModifier?.includes('empty-net') ? 'Empty net' : null,
    goal.shotType ? `${goal.shotType} shot` : null
  ].filter(Boolean).join(' · ')

  return (
    <div
      className={`goal-overlay${celebrate ? ' goal-overlay-celebrate' : ''}`}
      style={{
        backgroundColor: team?.primaryColor ?? '#1a222c',
        '--team-secondary': team?.secondaryColor ?? '#f5f7fa'
      } as React.CSSProperties}
    >
      {celebrate && <canvas ref={canvasRef} className='goal-confetti' />}
      <div className='goal-pop'>
        <TeamBadge abbreviation={goal.teamAbbrev} useSecondary padding='42px 26px' />
      </div>

      <div className='goal-content'>
        <div className={`goal-pop goal-title${goal.isShootoutWinner ? ' goal-title-long' : ''}`} style={{ color: team?.accentColor ?? '#f5f7fa' }}>
          {goal.isShootoutWinner ? 'SHOOTOUT WINNER' : 'GOAL'}
        </div>
        <div className='goal-rise goal-rise-1 goal-scorer'>
          {withTotal(goal.scorer, goal.goalsToDate)}
        </div>
        {!goal.isShootoutWinner && (
          <div className='goal-rise goal-rise-2 goal-detail'>{assists}</div>
        )}
        <div className='goal-rise goal-rise-3 goal-detail'>
          {details} | {awayAbbr} {goal.awayScore} – {goal.homeScore} {homeAbbr}
        </div>
      </div>
    </div>
  )
}

export default GoalOverlay