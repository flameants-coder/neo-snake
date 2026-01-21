import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { SnakeGame } from './components/SnakeGame';
import './index.css';

const AppContent: React.FC = () => {
    const { user } = useAuth();
    const [view, setView] = useState<'dashboard' | 'game'>('dashboard');

    if (!user) {
        return <LoginForm />;
    }

    return (
        <main className="h-full w-full">
            {view === 'dashboard' ? (
                <Dashboard onStartGame={() => setView('game')} />
            ) : (
                <SnakeGame onBack={() => setView('dashboard')} />
            )}
        </main>
    );
};

function App() {
    return (
        <AuthProvider>
            <div className="h-screen w-screen overflow-hidden bg-bg-color">
                <AppContent />
            </div>
        </AuthProvider>
    );
}

export default App;
