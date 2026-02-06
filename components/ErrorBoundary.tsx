import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-maison-dark flex items-center justify-center p-4">
                    <div className="max-w-md w-full bg-maison-charcoal/50 border border-maison-gold/20 p-8 rounded-sm text-center space-y-6 backdrop-blur-sm">
                        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20">
                            <AlertTriangle className="w-8 h-8 text-red-400" />
                        </div>

                        <div className="space-y-2">
                            <h1 className="font-serif text-2xl text-maison-cream">Something went wrong</h1>
                            <p className="text-maison-stone text-sm font-light">
                                We apologize for the inconvenience. The application encountered an unexpected error.
                            </p>
                        </div>

                        {this.state.error && (
                            <div className="p-4 bg-black/30 rounded text-left overflow-auto max-h-32 border border-white/5">
                                <code className="text-[10px] text-red-300 font-mono">
                                    {this.state.error.message}
                                </code>
                            </div>
                        )}

                        <button
                            onClick={() => window.location.reload()}
                            className="flex items-center justify-center gap-2 w-full py-3 bg-maison-gold text-maison-dark uppercase tracking-widest text-xs font-medium hover:bg-white transition-colors"
                        >
                            <RefreshCw className="w-4 h-4" />
                            <span>Reload Application</span>
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
