import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useChat } from './hooks/useChat';
import { SOPBrowser } from './components/SOPBrowser';
import { ChatInterface } from './components/ChatInterface';
import { ContextPanel } from './components/ContextPanel';
import { SOPLibraryModal } from './components/SOPLibraryModal';
import './styles/index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen bg-red-50">
          <div className="text-center p-8">
            <p className="text-red-600 font-semibold mb-2">Something went wrong</p>
            <p className="text-sm text-gray-600">{this.state.error?.message}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="mt-4 px-4 py-2 bg-pharma-primary text-white rounded-lg text-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const {
    messages,
    isLoading,
    domainFilter,
    lastResponse,
    sendMessage,
    clearChat,
    setDomainFilter,
  } = useChat();

  const [showLibrary, setShowLibrary] = useState(false);

  const handleSOPClick = (sopTitle) => {
    sendMessage(`Tell me about the SOP: ${sopTitle}`);
  };

  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-pharma-surface overflow-hidden">
        <SOPBrowser
          onSOPClick={handleSOPClick}
          onOpenLibrary={() => setShowLibrary(true)}
        />
        <ChatInterface
          messages={messages}
          isLoading={isLoading}
          domainFilter={domainFilter}
          setDomainFilter={setDomainFilter}
          sendMessage={sendMessage}
          clearChat={clearChat}
          onOpenLibrary={() => setShowLibrary(true)}
        />
        <ContextPanel lastResponse={lastResponse} />
      </div>

      {showLibrary && (
        <SOPLibraryModal onClose={() => setShowLibrary(false)} />
      )}

      <Toaster position="bottom-center" />
    </ErrorBoundary>
  );
}
