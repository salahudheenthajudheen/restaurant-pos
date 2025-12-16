import { useState } from 'react';
import { UtensilsCrossed, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button, Input, PinInput } from '@/components/common';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';

type LoginMode = 'email' | 'pin';

export function LoginPage() {
    const [mode, setMode] = useState<LoginMode>('pin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [pin, setPin] = useState('');
    const { login, loginWithPin, isLoading, error, clearError } = useAuthStore();

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        await login(email, password);
    };

    const handlePinLogin = async () => {
        if (pin.length === 4) {
            await loginWithPin(pin);
        }
    };

    // Auto-submit when PIN is complete
    const handlePinChange = (value: string) => {
        setPin(value);
        clearError();
        if (value.length === 4) {
            setTimeout(() => loginWithPin(value), 200);
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Left side - Branding */}
            <div className="lg:flex-1 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 p-8 lg:p-16 flex flex-col justify-center">
                <div className="max-w-md mx-auto lg:mx-0">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <UtensilsCrossed className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white font-display">RestaurantPOS</h1>
                            <p className="text-primary-200">Professional Point of Sale</p>
                        </div>
                    </div>

                    <div className="hidden lg:block space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-2xl">⚡</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-white">Lightning Fast</h3>
                                <p className="text-primary-200 text-sm">Process orders in seconds with our intuitive interface</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-2xl">📱</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-white">Works Everywhere</h3>
                                <p className="text-primary-200 text-sm">Responsive design for tablets, phones, and desktops</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-2xl">🔄</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-white">Real-time Sync</h3>
                                <p className="text-primary-200 text-sm">Kitchen, bar, and front-of-house stay in perfect sync</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Login form */}
            <div className="flex-1 lg:flex-1 p-8 lg:p-16 flex items-center justify-center bg-white dark:bg-surface-900">
                <div className="w-full max-w-md">
                    <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
                        Welcome back
                    </h2>
                    <p className="text-surface-500 dark:text-surface-400 mb-8">
                        Sign in to start your shift
                    </p>

                    {/* Mode tabs */}
                    <div className="flex bg-surface-100 dark:bg-surface-800 rounded-xl p-1 mb-8">
                        <button
                            onClick={() => { setMode('pin'); clearError(); }}
                            className={cn(
                                'flex-1 py-3 rounded-lg font-medium text-sm transition-all',
                                mode === 'pin'
                                    ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-sm'
                                    : 'text-surface-500 dark:text-surface-400'
                            )}
                        >
                            Quick PIN
                        </button>
                        <button
                            onClick={() => { setMode('email'); clearError(); }}
                            className={cn(
                                'flex-1 py-3 rounded-lg font-medium text-sm transition-all',
                                mode === 'email'
                                    ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-white shadow-sm'
                                    : 'text-surface-500 dark:text-surface-400'
                            )}
                        >
                            Email Login
                        </button>
                    </div>

                    {/* PIN Login */}
                    {mode === 'pin' && (
                        <div className="space-y-6">
                            <p className="text-center text-surface-600 dark:text-surface-400">
                                Enter your 4-digit PIN
                            </p>
                            <PinInput
                                value={pin}
                                onChange={handlePinChange}
                                error={error || undefined}
                            />
                            <Button
                                size="touch"
                                fullWidth
                                onClick={handlePinLogin}
                                isLoading={isLoading}
                                disabled={pin.length !== 4}
                            >
                                Sign In
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>

                            <div className="text-center text-sm text-surface-500 dark:text-surface-400 space-y-1">
                                <p>Demo PINs:</p>
                                <p><strong>Admin:</strong> 1234 | <strong>Server:</strong> 5678 | <strong>Kitchen:</strong> 9012</p>
                            </div>
                        </div>
                    )}

                    {/* Email Login */}
                    {mode === 'email' && (
                        <form onSubmit={handleEmailLogin} className="space-y-4">
                            <Input
                                label="Email"
                                type="email"
                                placeholder="you@restaurant.com"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); clearError(); }}
                                leftIcon={<Mail className="w-5 h-5" />}
                                error={error || undefined}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); clearError(); }}
                                leftIcon={<Lock className="w-5 h-5" />}
                            />
                            <Button
                                type="submit"
                                size="touch"
                                fullWidth
                                isLoading={isLoading}
                            >
                                Sign In
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>

                            <p className="text-center text-sm text-surface-500 dark:text-surface-400">
                                Demo: admin@pos.demo (any password)
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
