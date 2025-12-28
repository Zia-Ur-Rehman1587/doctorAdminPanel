'use client';

import React, { useState, useEffect } from 'react';

interface CarouselProps {
    images?: string[];
}

export const Carousel: React.FC<CarouselProps> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Default wellness images if none provided
    const defaultImages = [
        { emoji: '🧘', title: 'Stay Active', description: 'Daily exercise keeps you healthy' },
        { emoji: '💊', title: 'Take Medications', description: 'Remember your daily medications' },
        { emoji: '🥗', title: 'Eat Healthy', description: 'Nutritious meals for better health' },
        { emoji: '💤', title: 'Rest Well', description: 'Get 7-8 hours of sleep' },
        { emoji: '💧', title: 'Stay Hydrated', description: 'Drink plenty of water' },
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % defaultImages.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [defaultImages.length]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + defaultImages.length) % defaultImages.length);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % defaultImages.length);
    };

    return (
        <div className="relative overflow-hidden rounded-2xl">
            {/* Slides */}
            <div className="relative h-64 bg-gradient-to-br from-primary/20 to-secondary/20">
                {defaultImages.map((slide, index) => (
                    <div
                        key={index}
                        className={`
              absolute inset-0 flex flex-col items-center justify-center text-center p-8
              transition-all duration-500 ease-in-out
              ${index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
            `}
                    >
                        <div className="text-7xl mb-4 animate-bounce">{slide.emoji}</div>
                        <h3 className="text-2xl font-bold mb-2 text-black">{slide.title}</h3>
                        <p className="text-foreground-muted text-black">{slide.description}</p>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-hover flex items-center justify-center"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-hover flex items-center justify-center"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {defaultImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${index === currentIndex ? 'bg-primary w-6' : 'bg-black'}
            `}
                    />
                ))}
            </div>


            {/* upcoming reminders */}

        </div>
    );
};
