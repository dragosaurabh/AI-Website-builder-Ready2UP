"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AuditModalProps {
    open: boolean;
    onClose: () => void;
}

export default function AuditModal({ open, onClose }: AuditModalProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const firstFocusRef = useRef<HTMLInputElement>(null);

    /* Focus trap */
    useEffect(() => {
        if (!open) return;

        // Focus first input on open
        setTimeout(() => firstFocusRef.current?.focus(), 100);

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
                return;
            }

            if (e.key === "Tab" && dialogRef.current) {
                const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === first) {
                        e.preventDefault();
                        last?.focus();
                    }
                } else {
                    if (document.activeElement === last) {
                        e.preventDefault();
                        first?.focus();
                    }
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    /* Handle backdrop click */
    const handleBackdropClick = useCallback(
        (e: React.MouseEvent) => {
            if (e.target === e.currentTarget) onClose();
        },
        [onClose]
    );

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    onClick={handleBackdropClick}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="audit-modal-title"
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" aria-hidden="true" />

                    {/* Modal panel */}
                    <motion.div
                        ref={dialogRef}
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 z-10"
                    >
                        {/* Close */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                            aria-label="Close audit modal"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Content */}
                        <div className="text-center mb-6">
                            <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                            </div>
                            <h2 id="audit-modal-title" className="text-xl font-bold text-gray-900 mb-2">
                                Free 1-Minute Website Audit
                            </h2>
                            <p className="text-sm text-gray-500">
                                Enter your details and we&apos;ll generate a preview site for your business — free, no commitment.
                            </p>
                        </div>

                        {/* Preview thumbnail placeholder */}
                        <div className="mb-6 rounded-2xl bg-gradient-to-br from-primary/[0.04] to-secondary/[0.04] border border-gray-100 p-4 flex items-center justify-center h-32">
                            <div className="text-center">
                                <div className="w-8 h-8 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91M3.75 21h16.5a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 003.75 21z" />
                                    </svg>
                                </div>
                                <p className="text-xs text-gray-400">Your preview will appear here</p>
                            </div>
                        </div>

                        {/* Form */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                // Handle audit submission
                            }}
                            className="space-y-3"
                        >
                            <div>
                                <label htmlFor="audit-business" className="sr-only">
                                    Business name
                                </label>
                                <input
                                    ref={firstFocusRef}
                                    id="audit-business"
                                    type="text"
                                    placeholder="Your business name"
                                    className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-gray-400"
                                    aria-label="Enter your business name"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="audit-email" className="sr-only">
                                    Email address
                                </label>
                                <input
                                    id="audit-email"
                                    type="email"
                                    placeholder="you@email.com"
                                    className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-gray-400"
                                    aria-label="Enter your email address"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="audit-url" className="sr-only">
                                    Current website URL (optional)
                                </label>
                                <input
                                    id="audit-url"
                                    type="url"
                                    placeholder="yourwebsite.com (optional)"
                                    className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-gray-400"
                                    aria-label="Enter your current website URL, optional"
                                />
                            </div>
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full mt-2 bg-primary text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-700 transition-colors text-sm cursor-pointer"
                            >
                                Get My Free Preview
                            </motion.button>
                        </form>

                        <p className="text-[11px] text-gray-400 text-center mt-4">
                            No credit card required · Takes 60 seconds
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
