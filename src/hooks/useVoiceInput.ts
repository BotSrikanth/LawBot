// ============================================================
// useVoiceInput — Web Speech API hook for voice input
// ============================================================

"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface UseVoiceInputReturn {
    isListening: boolean;
    transcript: string;
    isSupported: boolean;
    startListening: () => void;
    stopListening: () => void;
    resetTranscript: () => void;
}

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Custom hook that wraps the Web Speech API (SpeechRecognition).
 * Provides start/stop/reset controls and a live transcript.
 * Uses `any` for the recognition instance since SpeechRecognition
 * types are not available in all TypeScript environments.
 */
export function useVoiceInput(): UseVoiceInputReturn {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [isSupported, setIsSupported] = useState(false);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        // Check browser support — vendor-prefixed in some browsers
        const SpeechRecognitionCtor: any =
            typeof window !== "undefined"
                ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
                : null;

        if (SpeechRecognitionCtor) {
            setIsSupported(true);
            const recognition = new SpeechRecognitionCtor();
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = "en-IN"; // Indian English

            recognition.onresult = (event: any) => {
                let finalTranscript = "";
                for (let i = 0; i < event.results.length; i++) {
                    finalTranscript += event.results[i][0].transcript;
                }
                setTranscript(finalTranscript);
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognition.onerror = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        }

        return () => {
            if (recognitionRef.current) {
                try { recognitionRef.current.stop(); } catch { /* ignore */ }
            }
        };
    }, []);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            setTranscript("");
            recognitionRef.current.start();
            setIsListening(true);
        }
    }, [isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        }
    }, [isListening]);

    const resetTranscript = useCallback(() => {
        setTranscript("");
    }, []);

    return {
        isListening,
        transcript,
        isSupported,
        startListening,
        stopListening,
        resetTranscript,
    };
}
