import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import birdAnimation from "../assets/bird.json";

// Physics constants
const PHYSICS = {
    MAX_SPEED: 5,
    MAX_FORCE: 0.2, // Stronger steering
    WANDER_CIRCLE_DIST: 50,
    WANDER_CIRCLE_RADIUS: 20,
    WANDER_ANGLE_CHANGE: 0.5,
    SEPARATION_RADIUS: 50,
    BANKING_FACTOR: 0.1,
};

interface Vector {
    x: number;
    y: number;
}

interface Poop {
    id: number;
    x: number;
    y: number;
    rotation: number;
    scale: number;
}

type BirdState = 'wandering' | 'seeking_perch' | 'landing' | 'sitting' | 'pecking' | 'panicking' | 'dragged';

// Vector Math Utils
const vec = {
    add: (v1: Vector, v2: Vector) => ({ x: v1.x + v2.x, y: v1.y + v2.y }),
    sub: (v1: Vector, v2: Vector) => ({ x: v1.x - v2.x, y: v1.y - v2.y }),
    mult: (v: Vector, n: number) => ({ x: v.x * n, y: v.y * n }),
    div: (v: Vector, n: number) => ({ x: v.x / n, y: v.y / n }),
    mag: (v: Vector) => Math.sqrt(v.x * v.x + v.y * v.y),
    normalize: (v: Vector) => {
        const m = Math.sqrt(v.x * v.x + v.y * v.y);
        return m === 0 ? { x: 0, y: 0 } : { x: v.x / m, y: v.y / m };
    },
    limit: (v: Vector, max: number) => {
        const m = Math.sqrt(v.x * v.x + v.y * v.y);
        if (m > max && m > 0) {
            return { x: (v.x / m) * max, y: (v.y / m) * max };
        }
        return v;
    },
};

export const AnimatedBird: React.FC = () => {
    // Physics Mutable State
    const lottieRef = useRef<LottieRefCurrentProps>(null);
    const pos = useRef<Vector>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const vel = useRef<Vector>({ x: PHYSICS.MAX_SPEED, y: 0 });
    const acc = useRef<Vector>({ x: 0, y: 0 });
    const wanderTheta = useRef<number>(0);
    const target = useRef<Vector>({ x: 0, y: 0 });
    const lastActionTime = useRef<number>(Date.now());
    const poopIdCounter = useRef(0);

    // React State
    const [state, setState] = useState<BirdState>('wandering');
    const [poops, setPoops] = useState<Poop[]>([]);

    // Framer Motion Values for high-performance updates
    const x = useMotionValue(pos.current.x);
    const y = useMotionValue(pos.current.y);
    const rotation = useMotionValue(0);
    const scaleX = useMotionValue(1); // For flipping

    // Smooth visual springs
    const smoothRotation = useSpring(rotation, { damping: 20, stiffness: 300 });

    // -------------------------------------------------------------------------
    // Gamification: Interactions
    // -------------------------------------------------------------------------
    const handleDragStart = () => {
        setState('dragged');
        // Reset velocity so it doesn't shoot off when released
        vel.current = { x: 0, y: 0 };
    };

    const handleDragEnd = (_: any, info: any) => {
        setState('panicking');
        lastActionTime.current = Date.now();

        // Fling physics!
        vel.current = {
            x: info.velocity.x * 0.5,
            y: info.velocity.y * 0.5
        };

        // Update physics pos to match where we dragged it
        pos.current = { x: x.get(), y: y.get() };

        setTimeout(() => setState('wandering'), 2000);
    };

    const handleClick = () => {
        if (state !== 'dragged') {
            setState('panicking');
            lastActionTime.current = Date.now();
            dropPoop(); // Defensive mechanism!
            setTimeout(() => setState('wandering'), 1500);
        }
    };

    // -------------------------------------------------------------------------
    // Logic: Perching & Decision Making
    // -------------------------------------------------------------------------
    const getPerch = () => {
        const potentialIds = ['perch-logo', 'perch-title', 'main-container'];
        const shuffled = potentialIds.sort(() => 0.5 - Math.random());
        for (const id of shuffled) {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top > 0 && rect.top < window.innerHeight && rect.width > 20) {
                    return {
                        x: rect.left + 20 + Math.random() * (rect.width - 40),
                        y: rect.top - 25
                    };
                }
            }
        }
        return null;
    };

    const dropPoop = useCallback(() => {
        const currentX = x.get();
        const currentY = y.get();

        const newPoop: Poop = {
            id: poopIdCounter.current++,
            x: currentX,
            y: currentY + 10,
            rotation: Math.random() * 360,
            scale: 0.5 + Math.random() * 0.8
        };
        setPoops(prev => [...prev, newPoop]);
        setTimeout(() => setPoops(prev => prev.filter(p => p.id !== newPoop.id)), 6000);
    }, [x, y]);

    // -------------------------------------------------------------------------
    // AI Loop (Brain)
    // -------------------------------------------------------------------------
    useEffect(() => {
        const brainInterval = setInterval(() => {
            if (state === 'dragged') return;

            const now = Date.now();
            const timeSinceAction = now - lastActionTime.current;

            if (state === 'wandering') {
                if (timeSinceAction > 4000 && Math.random() < 0.4) {
                    const perch = getPerch();
                    if (perch) {
                        target.current = perch;
                        setState('seeking_perch');
                        lastActionTime.current = now;
                    }
                }
                if (Math.random() < 0.05) dropPoop();
            } else if (state === 'sitting') {
                if (Math.random() < 0.05) dropPoop(); // Allow pooping while sitting

                if (timeSinceAction > 2000) {
                    const roll = Math.random();
                    if (roll < 0.4) {
                        setState('pecking');
                        setTimeout(() => {
                            setState(prev => prev === 'dragged' ? prev : 'sitting');
                        }, 1000);
                    } else if (roll < 0.7) {
                        setState('wandering');
                        lastActionTime.current = now;
                        // Push up
                        vel.current = { x: (Math.random() - 0.5) * 5, y: -5 };
                    }
                }
            }
        }, 1000);
        return () => clearInterval(brainInterval);
    }, [state, dropPoop]);

    // -------------------------------------------------------------------------
    // Physics Loop (Muscle)
    // -------------------------------------------------------------------------
    useEffect(() => {
        let cancelId: number;

        const update = () => {
            if (state === 'dragged') {
                // When dragging, we just follow the drag gesture (handled by Motion), 
                // but we update physics pos so we don't snap back when released
                pos.current = { x: x.get(), y: y.get() };
                cancelId = requestAnimationFrame(update);
                return;
            }

            // 1. Calculate Forces
            let steering = { x: 0, y: 0 };

            if (state === 'wandering' || state === 'panicking') {
                const circleCenter = vec.normalize(vel.current);
                const circleCenterScaled = vec.mult(circleCenter, PHYSICS.WANDER_CIRCLE_DIST);
                const displacement = {
                    x: Math.cos(wanderTheta.current) * PHYSICS.WANDER_CIRCLE_RADIUS,
                    y: Math.sin(wanderTheta.current) * PHYSICS.WANDER_CIRCLE_RADIUS
                };
                wanderTheta.current += (Math.random() - 0.5) * PHYSICS.WANDER_ANGLE_CHANGE;

                const wanderForce = vec.add(circleCenterScaled, displacement);
                steering = vec.add(steering, wanderForce);

                // Borders
                const margin = 100;
                if (pos.current.x < -margin || pos.current.x > window.innerWidth + margin ||
                    pos.current.y < -margin || pos.current.y > window.innerHeight + margin) {
                    const center = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
                    const toCenter = vec.sub(center, pos.current);
                    steering = vec.add(steering, vec.mult(vec.normalize(toCenter), 50));
                }

                if (state === 'panicking') steering = vec.mult(steering, 4);

            } else if (state === 'seeking_perch' || state === 'landing') {
                const desired = vec.sub(target.current, pos.current);
                const d = vec.mag(desired);

                if (d < 50) setState('landing');

                if (state === 'landing') {
                    // Slow down
                    const speed = Math.max(0.5, (d / 50) * PHYSICS.MAX_SPEED);
                    const desiredVel = vec.mult(vec.normalize(desired), speed);
                    const steer = vec.sub(desiredVel, vel.current);
                    steering = vec.mult(steer, 2);

                    if (d < 5) {
                        setState('sitting');
                        vel.current = { x: 0, y: 0 };
                        pos.current = { ...target.current };
                        // Snap exact
                        x.set(target.current.x);
                        y.set(target.current.y);
                    }
                } else {
                    const desiredVel = vec.mult(vec.normalize(desired), PHYSICS.MAX_SPEED);
                    steering = vec.sub(desiredVel, vel.current);
                }
            }

            // 2. Physics Integration
            if (state !== 'sitting' && state !== 'pecking') {
                const maxF = state === 'panicking' ? PHYSICS.MAX_FORCE * 3 : PHYSICS.MAX_FORCE;
                steering = vec.limit(steering, maxF);
                acc.current = vec.add(acc.current, steering);
                vel.current = vec.add(vel.current, acc.current);

                const maxS = state === 'panicking' ? PHYSICS.MAX_SPEED * 2 : PHYSICS.MAX_SPEED;
                vel.current = vec.limit(vel.current, maxS);
                pos.current = vec.add(pos.current, vel.current);
                acc.current = { x: 0, y: 0 };

                // Update Motion Values
                x.set(pos.current.x);
                y.set(pos.current.y);

                // Visuals (Rotation)
                if (vec.mag(vel.current) > 0.1) {
                    const angle = Math.atan2(vel.current.y, vel.current.x) * (180 / Math.PI);
                    rotation.set(angle);
                    scaleX.set(Math.abs(angle) > 90 ? -1 : 1);
                }
            } else {
                // Sitting/Pecking: keep pos fixed
                // but maybe bob a bit?
                x.set(pos.current.x);
                y.set(pos.current.y);
                rotation.set(0);
                scaleX.set(1);
            }

            cancelId = requestAnimationFrame(update);
        };

        update();
        return () => cancelAnimationFrame(cancelId);
    }, [state, x, y, rotation, scaleX]); // Dependencies

    // -------------------------------------------------------------------------
    // Visuals: Animation States
    // -------------------------------------------------------------------------

    useEffect(() => {
        if (!lottieRef.current) return;

        if (state === 'panicking') {
            lottieRef.current.setSpeed(2.5);
        } else if (state === 'seeking_perch' || state === 'landing') {
            lottieRef.current.setSpeed(1.5);
        } else if (state === 'sitting' || state === 'pecking') {
            lottieRef.current.setSpeed(0.5);
        } else {
            lottieRef.current.setSpeed(1);
        }
    }, [state]);

    return (
        <>
            <motion.div
                drag
                dragMomentum={false}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onClick={handleClick}
                style={{
                    x, y,
                    rotate: smoothRotation,
                    scaleX,
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    zIndex: 9999,
                    cursor: state === 'dragged' ? 'grabbing' : 'grab',
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                }}
                whileTap={{ scale: 0.9 }}
                animate={{
                    // Bouncing effect when dragging
                    scale: state === 'dragged' ? 1.2 : 1
                }}
            >
                {/* Lottie Animation */}
                <div style={{ width: 60, height: 60, transform: 'scale(1.5)' }}>
                    <Lottie
                        lottieRef={lottieRef}
                        animationData={birdAnimation}
                        loop={true}
                        autoplay={true}
                        style={{
                            width: '100%',
                            height: '100%',
                            filter: 'hue-rotate(320deg) saturate(1.2) brightness(1.1)' // Back to Pink
                        }}
                    />
                </div>
            </motion.div>

            {/* Poops */}
            {poops.map(poop => (
                <div
                    key={poop.id}
                    style={{
                        position: 'fixed',
                        left: poop.x,
                        top: poop.y,
                        zIndex: 9998,
                        pointerEvents: 'none',
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.5, opacity: 1, y: 0 }}
                        animate={{ y: window.innerHeight, rotate: 360 }}
                        transition={{ duration: 1.5, ease: "easeIn" }}
                    >
                        <div style={{ fontSize: 30 }}>💩</div>
                    </motion.div>
                </div>
            ))}
        </>
    );
};









