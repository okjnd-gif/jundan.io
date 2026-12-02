tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            },
            colors: {
                space: {
                    950: '#04050d',
                    900: '#090b1a',
                    800: '#121633',
                },
                nebula: {
                    cyan: '#00f5d4',
                    purple: '#9d4edd',
                    pink: '#f72585',
                    gold: '#ffb703'
                }
            },
            animation: {
                'float': 'float 7s ease-in-out infinite',
                'orbit-slow': 'spin 28s linear infinite',
                'orbit-reverse': 'spin 20s linear infinite reverse',
                'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': {
                        transform: 'translateY(0px)'
                    },
                    '50%': {
                        transform: 'translateY(-16px)'
                    },
                },
                pulseGlow: {
                    '0%, 100%': {
                        opacity: '0.6',
                        transform: 'scale(1)'
                    },
                    '50%': {
                        opacity: '1',
                        transform: 'scale(1.05)'
                    },
                }
            }
        }
    }
}