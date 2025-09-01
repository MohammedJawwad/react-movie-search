import React from 'react'
import ErrorMessage from '../ErrorMessage/ErrorMessage'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Something went wrong' }
  }
  componentDidCatch(error, info) {
    // You could log to an error reporting service here
    // console.error(error, info)
  }
  render() {
    if (this.state.hasError) {
      return <ErrorMessage message={this.state.message} />
    }
    return this.props.children
  }
}
