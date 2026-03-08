"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxLayerProps {
    children: React.ReactNode;
    className?: string;
    speed?: number;
}

export default function ParallaxLayer({
    children,
    className = "",
    speed = 0.3,
}: ParallaxLayerProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [speed * -100, speed * 100]);

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ y, willChange: "transform" }}
        >
            {children}
        </motion.div>
    );
}
