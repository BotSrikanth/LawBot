// ============================================================
// useVoiceInput — Web Speech API hook for voice input
// Supports multilingual recognition (English + Hindi).
// ============================================================

"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface UseVoiceInputReturn {
    isListening: boolean;
    transcript: string;
    isSupported: boolean;
    startListening: (lang?: string) => void;
    stopListening: () => void;
    resetTranscript: () => void;
}

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Custom hook that wraps the Web Speech API (SpeechRecognition).
 * Provides start/stop/reset controls and a live transcript.
 * Accepts an optional language code for multilingual recognition.
 */
export function useVoiceInput(): UseVoiceInputReturn {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [isSupported, setIsSupported] = useState(false);
    const recognitionRef = useRef<any>(null);
    const SpeechRecognitionCtorRef = useRef<any>(null);

    useEffect(() => {
        // Check browser support — vendor-prefixed in some browsers
        const SpeechRecognitionCtor: any =
            typeof window !== "undefined"
                ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
                : null;

        if (SpeechRecognitionCtor) {
            setIsSupported(true);
            SpeechRecognitionCtorRef.current = SpeechRecognitionCtor;
        }

        return () => {
            if (recognitionRef.current) {
                try { recognitionRef.current.stop(); } catch { /* ignore */ }
            }
        };
    }, []);

    const startListening = useCallback((lang?: string) => {
        if (!SpeechRecognitionCtorRef.current || isListening) return;

        // Stop any existing recognition
        if (recognitionRef.current) {
            try { recognitionRef.current.stop(); } catch { /* ignore */ }
        }

        const recognition = new SpeechRecognitionCtorRef.current();
        recognition.continuous = false;
        recognition.interimResults = true;

        // Set language based on app language preference
        // "hi-IN" for Hindi, "en-IN" for Indian English
        const targetLang = lang === "hi" ? "hi-IN" : "en-IN";
        recognition.lang = targetLang;
        console.log("[Voice] Starting recognition in:", targetLang);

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
        setTranscript("");
        recognition.start();
        setIsListening(true);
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
