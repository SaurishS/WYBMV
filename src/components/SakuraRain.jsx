import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SakuraRain = () => {
    const [flowers, setFlowers] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const id = Math.random().toString(36).substr(2, 9);
            const size = Math.random() * 20 + 20; // 20-40px
            const left = Math.random() * 100; // 0-100vw
            const duration = Math.random() * 10 + 5; // 5-15s
            const rotateStart = Math.random() * 360;

            setFlowers((prev) => [
                ...prev,
                { id, size, left, duration, rotateStart }
            ]);
        }, 300);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
            overflow: 'hidden'
        }}>
            <AnimatePresence>
                {flowers.map((flower) => (
                    <motion.img
                        key={flower.id}
                        src="/assets/sakuraflower.webp"
                        initial={{
                            y: -50,
                            x: '0',
                            opacity: 0,
                            rotate: flower.rotateStart
                        }}
                        animate={{
                            y: '105vh',
                            opacity: [0, 1, 1, 0],
                            rotate: flower.rotateStart + 360
                        }}
                        transition={{
                            duration: flower.duration,
                            ease: "linear"
                        }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'absolute',
                            width: `${flower.size}px`,
                            left: `${flower.left}%`
                        }}
                        onAnimationComplete={() => {
                            setFlowers((prev) => prev.filter((f) => f.id !== flower.id));
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default SakuraRain;
