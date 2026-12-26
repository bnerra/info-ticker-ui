/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from 'react'

export const GOAL_ALERT_MS = 10000

// Returns the goal to celebrate right now, or null
export const useGoalAlert = (liveGoals: any[] | null | undefined) => {
  const [activeGoal, setActiveGoal] = useState<any | null>(null)

  // Goal IDs already seen. null = not started yet (no live game seen)
  const seenIds = useRef<Set<number> | null>(null)

  useEffect(() => {
    // No live game: forget everything so the next game starts fresh
    if (!liveGoals) {
      seenIds.current = null
      setActiveGoal(null)
      return
    }

    // First live payload: remember existing goals without celebrating them
    if (!seenIds.current) {
      seenIds.current = new Set(liveGoals.map((goal) => goal.eventId))
      return
    }

    const newgoals = liveGoals.filter((goal) => !seenIds.current!.has(goal.eventId))

    for (const goal of newgoals) seenIds.current.add(goal.eventId)

    if (newgoals.length) setActiveGoal(newgoals.at(-1))
  }, [liveGoals])

  useEffect(() => {
    if (!activeGoal) return

    const timer = setTimeout(() => setActiveGoal(null), GOAL_ALERT_MS)

    return () => clearTimeout(timer)

  }, [activeGoal])

  return activeGoal
}