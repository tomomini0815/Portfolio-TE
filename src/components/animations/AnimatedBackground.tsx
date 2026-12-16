import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface Bubble {
    id: number;
    size: number;
    top: number;
    left: number;
    duration: number;
    delay: number;
    xMove1: number;
    yMove1: number;
    xMove2: number;
    yMove2: number;
    opacity: number;
    intensity: number;
}

export const AnimatedBackground = () => {
    const isMobile = useIsMobile();
    const [bubbles, setBubbles] = useState<Bubble[]>([]);

    useEffect(() => {
        // モバイルでは最小限のバブル数に削減
        const count = isMobile ? 4 : 12;
        const newBubbles = Array.from({ length: count }).map((_, i) => ({
            id: i,
            size: Math.random() * 8 + 3,
            top: Math.random() * 100,
            left: Math.random() * 100,
            // モバイルでは動きを遅くしてCPU負荷を下げる
            duration: isMobile ? Math.random() * 20 + 50 : Math.random() * 20 + 30,
            delay: Math.random() * 5,
            xMove1: (Math.random() - 0.5) * (isMobile ? 30 : 60),
            yMove1: (Math.random() - 0.5) * (isMobile ? 30 : 60),
            xMove2: (Math.random() - 0.5) * (isMobile ? 30 : 60),
            yMove2: (Math.random() - 0.5) * (isMobile ? 30 : 60),
            opacity: Math.random() * 0.3 + 0.1,
            intensity: Math.random() * 0.4 + 0.3,
        }));
        setBubbles(newBubbles);
    }, [isMobile]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none bg-background">
            {/* Ambient center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full bg-primary/5 blur-3xl opacity-50" />

            {/* Sphere 1 - Large, Top Right */}
            <motion.div
                className="absolute w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full opacity-20 mix-blend-multiply"
                style={{
                    top: "-10%",
                    right: "-5%",
                    background: "radial-gradient(circle at 30% 30%, hsl(var(--primary) / 0.55), transparent 70%)",
                }}
                animate={isMobile ? {} : {
                    y: [0, -40, 20, 0],
                    x: [0, 30, -10, 0],
                    scale: [1, 1.05, 0.95, 1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Sphere 2 - Medium, Bottom Left */}
            <motion.div
                className="absolute w-[30vw] h-[30vw] max-w-[450px] max-h-[450px] rounded-full opacity-15 mix-blend-multiply"
                style={{
                    bottom: "-5%",
                    left: "-10%",
                    background: "radial-gradient(circle at 30% 30%, hsl(var(--primary) / 0.45), transparent 70%)",
                }}
                animate={isMobile ? {} : {
                    y: [0, 50, -20, 0],
                    x: [0, -30, 40, 0],
                    scale: [1, 1.1, 0.9, 1],
                }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />

            {/* Random Floating Bubbles - モバイルでは数を絞って動きも控えめに */}
            {bubbles.map((bubble) => (
                <motion.div
                    key={bubble.id}
                    className="absolute rounded-full mix-blend-multiply"
                    style={{
                        top: `${bubble.top}%`,
                        left: `${bubble.left}%`,
                        width: `${bubble.size}vw`,
                        height: `${bubble.size}vw`,
                        maxWidth: `${bubble.size * 12}px`,
                        maxHeight: `${bubble.size * 12}px`,
                        background: `radial-gradient(circle at 30% 30%, hsl(var(--primary) / ${bubble.intensity * 0.6}), transparent 70%)`,
                        opacity: bubble.opacity * 0.7,
                    }}
                    animate={isMobile ? {} : {
                        y: [0, bubble.yMove1, bubble.yMove2, 0],
                        x: [0, bubble.xMove1, bubble.xMove2, 0],
                        scale: [1, 1.1, 0.9, 1],
                    }}
                    transition={{
                        duration: bubble.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: bubble.delay,
                    }}
                />
            ))}

        </div>
    );
};
