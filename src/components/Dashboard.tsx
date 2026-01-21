import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Trophy, Clock, History, LogOut, Play } from 'lucide-react';

interface DashboardProps {
    onStartGame: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartGame }) => {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 h-full overflow-y-auto">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                {/* User Info & Stats */}
                <div className="md:col-span-1 space-y-6">
                    <div className="glass-card p-6 border-l-4 border-primary">
                        <h3 className="text-sm text-text-muted uppercase tracking-wider mb-1">當前特工</h3>
                        <p className="text-2xl font-bold mb-4">{user.username}</p>
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                            <Clock className="w-4 h-4" />
                            <span>{user.loginTime}</span>
                        </div>
                        <button
                            onClick={logout}
                            className="mt-6 flex items-center gap-2 text-xs text-secondary hover:underline"
                        >
                            <LogOut className="w-3 h-3" /> 登出系統
                        </button>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-sm text-text-muted uppercase tracking-wider">最高分紀錄</h3>
                            <Trophy className="text-primary w-5 h-5" />
                        </div>
                        <p className="text-4xl font-bold text-primary">{user.highScore}</p>
                    </div>
                </div>

                {/* History & Actions */}
                <div className="md:col-span-2 space-y-6">
                    <div className="glass-card p-6 h-full flex flex-col">
                        <div className="flex items-center gap-2 mb-6">
                            <History className="text-text-muted w-5 h-5" />
                            <h3 className="font-semibold">歷史任務數據</h3>
                        </div>

                        <div className="flex-1 space-y-4">
                            {user.history.length === 0 ? (
                                <div className="text-center py-12 text-text-muted italic">
                                    暫無數據，請開始首次任務
                                </div>
                            ) : (
                                user.history.map((record, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                                        <span className="text-sm">{record.date}</span>
                                        <span className="font-mono text-primary font-bold">{record.score} PTS</span>
                                    </div>
                                ))
                            )}
                        </div>

                        <button
                            onClick={onStartGame}
                            className="neon-btn mt-8 py-4 flex items-center justify-center gap-3 bg-primary/10"
                        >
                            <Play className="fill-current" /> 開始新遊戲
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
