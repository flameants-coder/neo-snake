import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { RotateCcw, Home, XCircle } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

interface Point {
    x: number;
    y: number;
}

interface SnakeGameProps {
    onBack: () => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onBack }) => {
    const { user, saveGame } = useAuth();
    const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
    const [food, setFood] = useState<Point>({ x: 5, y: 5 });
    const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
    const [isGameOver, setIsGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const gameLoopRef = useRef<number>();

    const generateFood = useCallback((currentSnake: Point[]) => {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE),
            };
            if (!currentSnake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
        }
        return newFood;
    }, []);

    const resetGame = () => {
        setSnake(INITIAL_SNAKE);
        setDirection(INITIAL_DIRECTION);
        setFood(generateFood(INITIAL_SNAKE));
        setScore(0);
        setIsGameOver(false);
        setIsPaused(false);
    };

    const moveSnake = useCallback(() => {
        if (isGameOver || isPaused) return;

        setSnake(prevSnake => {
            const head = prevSnake[0];
            const newHead = {
                x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
                y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
            };

            // Check collision with self
            if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
                setIsGameOver(true);
                saveGame(score);
                return prevSnake;
            }

            const newSnake = [newHead, ...prevSnake];

            // Check food
            if (newHead.x === food.x && newHead.y === food.y) {
                setScore(s => s + 10);
                setFood(generateFood(newSnake));
            } else {
                newSnake.pop();
            }

            return newSnake;
        });
    }, [direction, food, generateFood, isGameOver, isPaused, score, saveGame]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            switch (e.key) {
                case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
                case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
                case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
                case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
                case ' ': setIsPaused(p => !p); break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [direction]);

    useEffect(() => {
        gameLoopRef.current = window.setInterval(moveSnake, INITIAL_SPEED);
        return () => clearInterval(gameLoopRef.current);
    }, [moveSnake]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear background
        ctx.fillStyle = '#15171e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Grid (Subtle)
        ctx.strokeStyle = '#2d313d';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= GRID_SIZE; i++) {
            ctx.beginPath();
            ctx.moveTo(i * CELL_SIZE, 0);
            ctx.lineTo(i * CELL_SIZE, canvas.height);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * CELL_SIZE);
            ctx.lineTo(canvas.width, i * CELL_SIZE);
            ctx.stroke();
        }

        // Draw Food
        ctx.fillStyle = '#ff4466';
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(255, 68, 102, 0.6)';
        ctx.beginPath();
        ctx.arc(
            food.x * CELL_SIZE + CELL_SIZE / 2,
            food.y * CELL_SIZE + CELL_SIZE / 2,
            CELL_SIZE / 2 - 2,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Draw Snake
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0, 255, 136, 0.5)';
        snake.forEach((segment, index) => {
            ctx.fillStyle = index === 0 ? '#00ff88' : '#00cc6e';
            const size = index === 0 ? CELL_SIZE - 2 : CELL_SIZE - 4;
            const offset = (CELL_SIZE - size) / 2;
            ctx.fillRect(
                segment.x * CELL_SIZE + offset,
                segment.y * CELL_SIZE + offset,
                size,
                size
            );
        });

        // Reset shadow
        ctx.shadowBlur = 0;
    }, [snake, food]);

    return (
        <div className="flex flex-col items-center justify-center h-full p-4">
            <div className="mb-6 flex items-center justify-between w-full max-w-[400px]">
                <div>
                    <p className="text-xs text-text-muted uppercase tracking-widest">Score</p>
                    <p className="text-3xl font-bold text-primary">{score}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-text-muted uppercase tracking-widest">Agent</p>
                    <p className="text-sm font-semibold">{user?.username}</p>
                </div>
            </div>

            <div className="relative glass-card p-2 border-primary/30">
                <canvas
                    ref={canvasRef}
                    width={GRID_SIZE * CELL_SIZE}
                    height={GRID_SIZE * CELL_SIZE}
                    className="rounded-lg shadow-2xl"
                />

                <AnimatePresence>
                    {isPaused && !isGameOver && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center rounded-lg"
                        >
                            <p className="text-2xl font-bold text-white tracking-[0.5em]">PAUSED</p>
                        </motion.div>
                    )}

                    {isGameOver && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center rounded-lg p-6 text-center"
                        >
                            <XCircle className="text-secondary w-16 h-16 mb-4" />
                            <h2 className="text-3xl font-black text-white mb-2 italic">MISSION FAILED</h2>
                            <p className="text-text-muted mb-6">最終得分: <span className="text-primary font-bold">{score}</span></p>

                            <div className="flex gap-4">
                                <button onClick={resetGame} className="neon-btn flex items-center gap-2 text-sm">
                                    <RotateCcw className="w-4 h-4" /> 再次嘗試
                                </button>
                                <button onClick={onBack} className="neon-btn border-text-muted text-text-muted hover:bg-text-muted hover:text-bg-color flex items-center gap-2 text-sm">
                                    <Home className="w-4 h-4" /> 返回大廳
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-8 text-xs text-text-muted flex gap-6">
                <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 font-mono">ARROWS</span>
                    控制移動
                </div>
                <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 font-mono">SPACE</span>
                    暫停遊戲
                </div>
            </div>
        </div>
    );
};
