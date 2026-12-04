import { nhlTeams } from '../../data/nhlTeams'

interface TeamBadgeProps {
  abbreviation: string
  useSecondary?: boolean // for color clashes
  fontSize?: string
}

const TeamBadge = ({ abbreviation, useSecondary = false, fontSize = '90px' }: TeamBadgeProps) => {
  const team = nhlTeams.find((t: any) => t.abbreviation === abbreviation)

  const background = useSecondary ? team?.secondaryColor : team?.primaryColor
  const color = useSecondary ? team?.primaryColor : team?.accentColor

  return (
    <div style={{
      backgroundColor: background ?? '#2a333f',
      color: color ?? '#f5f7fa',
      fontFamily: 'Rajdhani',
      fontWeight: 700,
      fontSize,
      padding: '0 24px',
      borderRadius: '8px',
      display: 'inline-block'
    }}>
      {abbreviation}
    </div>
  )
}

export default TeamBadge
