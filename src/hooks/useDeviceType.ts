import { useState, useEffect } from 'react';
import type { DeviceType, Orientation } from '@/types';

interface DeviceInfo {
    type: DeviceType;
    orientation: Orientation;
    isTouchDevice: boolean;
    isStandalone: boolean;
}

export function useDeviceType(): DeviceInfo {
    const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(() => getDeviceInfo());

    useEffect(() => {
        const handleResize = () => {
            setDeviceInfo(getDeviceInfo());
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('orientationchange', handleResize);
        };
    }, []);

    return deviceInfo;
}

function getDeviceInfo(): DeviceInfo {
    const width = window.innerWidth;
    const height = window.innerHeight;

    let type: DeviceType = 'desktop';
    if (width < 768) {
        type = 'mobile';
    } else if (width < 1024) {
        type = 'tablet';
    }

    const orientation: Orientation = width > height ? 'landscape' : 'portrait';

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Check if running as installed PWA
    const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    return {
        type,
        orientation,
        isTouchDevice,
        isStandalone,
    };
}

export function useTouchDevice(): boolean {
    const { isTouchDevice } = useDeviceType();
    return isTouchDevice;
}

export function useOrientation(): Orientation {
    const { orientation } = useDeviceType();
    return orientation;
}
