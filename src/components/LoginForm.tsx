import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, LogIn } from 'lucide-react';

export const LoginForm: React.FC = () => {
    const [username, setUsername] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) {
            login(username.trim());
        }
    };

    return (
        <div className="flex items-center justify-center h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 w-full max-w-md"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <LogIn className="text-primary w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-widest uppercase">機戰貪吃蛇</h2>
                    <p className="text-text-muted text-sm mt-2">請輸入您的代號以開始行動</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative">
                        <User className="absolute left-3 top-3.5 text-text-muted w-5 h-5" />
                        <input
                            type="text"
                            placeholder="用戶名稱"
                            className="input-field pl-12"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="neon-btn w-full flex items-center justify-center gap-2">
                        登入系統
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-border-color text-center">
                    <p className="text-xs text-text-muted leading-relaxed">
                        數據將保存在您的本地瀏覽器檔案中<br />
                        系統版本: v1.0.0-PROTOTYPE
                    </p>
                </div>
            </motion.div>
        </div>
    );
};
