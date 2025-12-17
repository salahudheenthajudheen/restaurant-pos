import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface LazyImageProps {
    src: string;
    alt: string;
    className?: string;
    placeholderClassName?: string;
    fallback?: string;
}

export function LazyImage({
    src,
    alt,
    className,
    placeholderClassName,
    fallback = '/icons/icon-192.png',
}: LazyImageProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isError, setIsError] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const imgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!imgRef.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: '50px',
                threshold: 0.01,
            }
        );

        observer.observe(imgRef.current);
        return () => observer.disconnect();
    }, []);

    const handleLoad = () => {
        setIsLoaded(true);
    };

    const handleError = () => {
        setIsError(true);
    };

    return (
        <div ref={imgRef} className={cn('relative overflow-hidden', className)}>
            {/* Placeholder skeleton */}
            {!isLoaded && (
                <div
                    className={cn(
                        'absolute inset-0 skeleton',
                        placeholderClassName
                    )}
                />
            )}

            {/* Actual image */}
            {isInView && (
                <img
                    src={isError ? fallback : src}
                    alt={alt}
                    onLoad={handleLoad}
                    onError={handleError}
                    className={cn(
                        'w-full h-full object-cover transition-opacity duration-300',
                        isLoaded ? 'opacity-100' : 'opacity-0'
                    )}
                    loading="lazy"
                    decoding="async"
                />
            )}
        </div>
    );
}
