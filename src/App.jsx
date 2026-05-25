import { useState } from 'react';
import { MessageSquare, Sparkles, User, Zap } from 'lucide-react';
import ReplyGenerator from './components/ReplyGenerator';
import OpenerGenerator from './components/OpenerGenerator';
import BioWriter from './components/BioWriter';

function App() {
  const [activeTab, setActiveTab] = useState('reply');

  const renderContent = () => {
    switch (activeTab) {
      case 'reply':
        return <ReplyGenerator />;
      case 'opener':
        return <OpenerGenerator />;
      case 'bio':
        return <BioWriter />;
      default:
        return <ReplyGenerator />;
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-background">
      <div className="w-full max-w-md flex flex-col relative pb-20">
        {/* Header */}
        <header className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <Zap className="text-white w-5 h-5" />
            </div>
            <h1 className="text-2xl font-bold italic gradient-text">RIZZ AI</h1>
          </div>
          <button className="glass p-2 rounded-full">
            <User className="w-5 h-5 text-gray-400" />
          </button>
        </header>

        {/* Content Area */}
        <main className="flex-1 px-6 overflow-y-auto">
          {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md glass border-t border-white/10 px-6 py-3 flex justify-around items-center">
          <button
            onClick={() => setActiveTab('reply')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'reply' ? 'text-primary' : 'text-gray-500'}`}
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-[10px] font-medium">Reply</span>
          </button>
          <button
            onClick={() => setActiveTab('opener')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'opener' ? 'text-primary' : 'text-gray-500'}`}
          >
            <Sparkles className="w-6 h-6" />
            <span className="text-[10px] font-medium">Opener</span>
          </button>
          <button
            onClick={() => setActiveTab('bio')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'bio' ? 'text-primary' : 'text-gray-500'}`}
          >
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium">Bio</span>
          </button>
        </nav>
      </div>
    </div>
  );
}

export default App;
