/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                darkstar: {
                    bg: '#050508',
                    surface: '#0A0A0F',
                    card: '#111118',
                    purple: '#8B5CF6',
                    violet: '#A855F7',
                    deep: '#7C3AED',
                    indigo: '#6366F1',
                    cyan: '#38BDF8',
                },
            },
            boxShadow: {
                glow: '0 0 30px -5px rgba(139, 92, 246, 0.35)',
                'glow-strong': '0 0 40px -4px rgba(168, 85, 247, 0.5)',
            },
        },
    },
    plugins: [],
};