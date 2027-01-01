import * as React from 'react'

export interface DynamicPlayerData {
  name: string
  headline?: string
  [key: string]: string | number | undefined
}

interface PositionMatchupProps {
  leftSidePlayers: DynamicPlayerData[]
  rightSidePlayers: DynamicPlayerData[]
  stacked?: boolean
}

const PositionLeaders: React.FC<PositionMatchupProps> = ({ leftSidePlayers, rightSidePlayers, stacked = false }) => {

 if (!leftSidePlayers && !rightSidePlayers) {
  return <></>
 }

  const renderPlayerBlock = (player: DynamicPlayerData, alignment: 'left' | 'right') => {
    const isRightAligned = alignment === 'left'

    return (
      <div style={{ ...styles.batterBlock, ...(stacked && { flexDirection: 'column' as const, gap: '6px '})}}>
        <div style={isRightAligned ? styles.nameLeft : styles.nameRight}>
          {player.name}
        </div>
        <div style={{ ...styles.statRow, justifyContent: isRightAligned ? 'flex-end' : 'flex-start', alignItems: 'baseline' }}>
          {player.headline && <span style={styles.headline}>{player.headline}</span>}
          <span>{player.summary}</span>
        </div>
      </div>
    )
  }

  const styles = {
    container: {
      width: '1024px',
      height: '100%',
      margin: '0 auto',
      padding: '0 18px',
      backgroundColor: '#1a222c',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxSizing: 'border-box' as const,
      overflow: 'hidden'
    },
    leftColumn: {
      paddingTop: '15px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column' as const,
      justifyContent: 'center',
      gap: '12px',
      alignItems: 'center'
    },
    rightColumn: {
      paddingTop: '15px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column' as const,
      justifyContent: 'center',
      gap: '12px',
      alignItems: 'center'
    },
    headline: {
      fontFamily: 'Rajdhani',
      fontWeight: 600,
      fontSize: '31px',
      color: '#f5f7fa'
    },
    divider: {
      width: '1px',
      height: '100px',
      backgroundColor: '#e5e7eb',
      flexShrink: 0
    },
    batterBlock: {
      display: 'flex',
      gap: '16px',
      fontSize: '27px'
    },
    nameLeft: {
      fontFamily: 'sans-serif',
      fontSize: '30px',
      fontWeight: '600',
      color: '#e7e7e7',
      textAlign: 'right' as const,
      marginBottom: '2px'
    },
    nameRight: {
      fontFamily: 'sans-serif',
      fontSize: '30px',
      fontWeight: '600',
      color: '#e7e7e7',
      textAlign: 'left' as const,
      marginBottom: '2px'
    },
    statRow: {
      display: 'flex',
      gap: '16px',
      color: '#cfcfcf',
      lineHeight: 1.25
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.leftColumn}>
        {
          leftSidePlayers.map((player: DynamicPlayerData) => renderPlayerBlock(player, 'left'))
        }
      </div>

      <div style={styles.divider}></div>

      <div style={styles.rightColumn}>
        {
          rightSidePlayers.map((player: DynamicPlayerData) => renderPlayerBlock(player, 'right'))
        }
      </div>
    </div>
  )
}

export default PositionLeaders
