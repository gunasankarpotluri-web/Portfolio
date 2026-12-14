import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; resetKey: string };

// Catches a crash inside a page, so one broken component can't blank the whole site.
export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    componentDidUpdate(prev: Props) {
        if (this.state.failed && prev.resetKey !== this.props.resetKey) this.setState({ failed: false });
    }
    render() {
        if (!this.state.failed) return this.props.children;
        return (
            <div className="page">
                <h1>Something went wrong</h1>
                <p className="prose">This page could not load. Try another page, or refresh.</p>
            </div>
        );
    }
}