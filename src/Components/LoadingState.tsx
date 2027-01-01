import './LoadingState.css'

interface LoadingStateProps {
  message?: string
}

const LoadingState = ({ message = 'Loading…' }: LoadingStateProps) => (
  <div className='loading-state'>
    <div className='loading-spinner' />
    <p className='loading-message'>{message}</p>
  </div>
)

export default LoadingState