import { Component } from 'react';

export class SceneBoundary extends Component {
  state = { unavailable: false };

  static getDerivedStateFromError() {
    return { unavailable: true };
  }

  render() {
    return this.state.unavailable ? this.props.fallback ?? null : this.props.children;
  }
}
