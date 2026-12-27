import type { ReactNode } from 'react'
import TeamBadge from './TeamBadge'
import { homeBadgeNeedsSecondary } from '../../utils/nhlFormat'

interface SecondaryFrameProps {
  label: string
  awayAbbr?: string // badges only show when both are given
  homeAbbr?: string
  children: ReactNode
}

const LABEL_ROW_HEIGHT = '26px'

const SecondaryFrame = ({ label, awayAbbr, homeAbbr, children }: SecondaryFrameProps) => {
  const showBadges = Boolean(awayAbbr && homeAbbr)

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#1a222c' }}>
      <div style={{ height: LABEL_ROW_HEIGHT, flexShrink: 0, display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', padding: '0 18px' }}>
        <div style={{ justifySelf: 'start' }}>
          {showBadges && <TeamBadge abbreviation={awayAbbr!} fontSize='24px' padding='0 10px' />}
        </div>

        <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '24px', letterSpacing: '3px', color: '#9aa4b1' }}>
          {label}
        </div>

        <div style={{ justifySelf: 'end' }}>
          {showBadges && (
            <TeamBadge
              abbreviation={homeAbbr!}
              useSecondary={homeBadgeNeedsSecondary(awayAbbr, homeAbbr)}
              fontSize='24px'
              padding='0 10px'
            />
          )}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>{children}</div>
    </div>
  )
}

export default SecondaryFrame