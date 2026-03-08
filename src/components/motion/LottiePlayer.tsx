"use client";

import React, { useEffect, useRef, useState } from "react";
import lottie, { AnimationItem } from "lottie-web";

interface LottiePlayerProps {
    src: string;
    fallbackSrc: string;
    alt: string;
    className?: string;
    loop?: boolean;
    autoplay?: boolean;
    lazy?: boolean;
}

/**
 * Lightweight Lottie player with intersection-observer lazy loading
 * and SVG fallback when JS is unavailable or Lottie fails.
 */
export default function LottiePlayer({
    src,
    fallbackSrc,
    alt,
    className = "",
    loop = true,
    autoplay = true,
    lazy = true,
}: LottiePlayerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const animRef = useRef<AnimationItem | null>(null);
    const [hasError, setHasError] = useState(false);
    const [isVisible, setIsVisible] = useState(!lazy);

    /* Intersection observer for lazy loading */
    useEffect(() => {
        if (!lazy || !containerRef.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "200px" }
        );

        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [lazy]);

    /* Load lottie animation */
    useEffect(() => {
        if (!isVisible || !containerRef.current || hasError) return;

        try {
            animRef.current = lottie.loadAnimation({
                container: containerRef.current,
                renderer: "svg",
                loop,
                autoplay,
                path: src,
            });

            animRef.current.addEventListener("data_failed", () => {
                setHasError(true);
            });
        } catch {
            setHasError(true);
        }

        return () => {
            animRef.current?.destroy();
        };
    }, [isVisible, src, loop, autoplay, hasError]);

    if (hasError) {
        return (
            <img
                src={fallbackSrc}
                alt={alt}
                className={className}
                loading="lazy"
            />
        );
    }

    return (
        <div
            ref={containerRef}
            className={className}
            role="img"
            aria-label={alt}
        >
            {/* SVG fallback for no-JS via noscript */}
            <noscript>
                <img src={fallbackSrc} alt={alt} className={className} />
            </noscript>
        </div>
    );
}
