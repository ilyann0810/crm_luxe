import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			primary: {
  				'50': '#fefce8',
  				'100': '#fef9c3',
  				'200': '#fef08a',
  				'300': '#fde047',
  				'400': '#facc15',
  				'500': '#c9a227',
  				'600': '#a78b1a',
  				'700': '#856d14',
  				'800': '#6b5610',
  				'900': '#5a480d',
  				'950': '#3d2f08',
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			navy: {
  				'50': '#f0f4ff',
  				'100': '#e0e8ff',
  				'200': '#c7d2fe',
  				'300': '#a5b4fc',
  				'400': '#818cf8',
  				'500': '#1e3a5f',
  				'600': '#183050',
  				'700': '#122640',
  				'800': '#0d1c30',
  				'900': '#081220',
  				'950': '#040910'
  			},
  			neutral: {
  				'50': '#fafafa',
  				'100': '#f5f5f5',
  				'200': '#e5e5e5',
  				'300': '#d4d4d4',
  				'400': '#a3a3a3',
  				'500': '#737373',
  				'600': '#525252',
  				'700': '#404040',
  				'800': '#262626',
  				'900': '#171717',
  				'950': '#0a0a0a'
  			},
  			success: {
  				'50': '#f0fdf4',
  				'500': '#22c55e',
  				'600': '#16a34a'
  			},
  			warning: {
  				'50': '#fffbeb',
  				'500': '#f59e0b',
  				'600': '#d97706'
  			},
  			error: {
  				'50': '#fef2f2',
  				'500': '#ef4444',
  				'600': '#dc2626'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'system-ui',
  				'sans-serif'
  			],
  			display: [
  				'Playfair Display',
  				'serif'
  			]
  		},
  		boxShadow: {
  			soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
  			card: '0 0 0 1px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.05)',
  			elevated: '0 10px 40px -10px rgba(0, 0, 0, 0.1)'
  		},
  		animation: {
  			'fade-in': 'fadeIn 0.5s ease-out',
  			'slide-up': 'slideUp 0.5s ease-out',
  			'pulse-slow': 'pulse 3s infinite',
  			shine: 'shine 5s linear infinite',
  			'star-movement-bottom': 'star-movement-bottom linear infinite alternate',
  			'star-movement-top': 'star-movement-top linear infinite alternate',
  			'loader-spin': 'loader-spin 8s linear infinite',
  			'loader-spin-reverse': 'loader-spin-reverse 10s linear infinite',
  			'loader-glow': 'loader-glow 1.5s ease-in-out infinite',
  			'loader-pulse-glow': 'loader-pulse-glow 2s ease-in-out infinite',
  			'loader-float': 'loader-float 3s ease-in-out infinite',
  			'loader-dot-pulse': 'loader-dot-pulse 1.2s ease-in-out infinite',
  			'loader-text-pulse': 'loader-text-pulse 1.5s ease-in-out infinite'
  		},
  		keyframes: {
  			fadeIn: {
  				'0%': {
  					opacity: '0'
  				},
  				'100%': {
  					opacity: '1'
  				}
  			},
  			slideUp: {
  				'0%': {
  					opacity: '0',
  					transform: 'translateY(10px)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			shine: {
  				'0%': {
  					'background-position': '100%'
  				},
  				'100%': {
  					'background-position': '-100%'
  				}
  			},
  			'star-movement-bottom': {
  				'0%': {
  					transform: 'translate(0%, 0%)',
  					opacity: '1'
  				},
  				'100%': {
  					transform: 'translate(-100%, 0%)',
  					opacity: '0'
  				}
  			},
  			'star-movement-top': {
  				'0%': {
  					transform: 'translate(0%, 0%)',
  					opacity: '1'
  				},
  				'100%': {
  					transform: 'translate(100%, 0%)',
  					opacity: '0'
  				}
  			},
  			'loader-spin': {
  				'0%': { transform: 'rotate(0deg)' },
  				'100%': { transform: 'rotate(360deg)' }
  			},
  			'loader-spin-reverse': {
  				'0%': { transform: 'rotate(0deg)' },
  				'100%': { transform: 'rotate(-360deg)' }
  			},
  			'loader-glow': {
  				'0%, 100%': { opacity: '0.3', transform: 'scale(0.9)' },
  				'50%': { opacity: '0.6', transform: 'scale(1.1)' }
  			},
  			'loader-pulse-glow': {
  				'0%, 100%': { transform: 'scale(1)', opacity: '0.3' },
  				'50%': { transform: 'scale(1.3)', opacity: '0.6' }
  			},
  			'loader-float': {
  				'0%, 100%': { transform: 'translateY(-100px)', opacity: '0' },
  				'50%': { transform: 'translateY(100px)', opacity: '1' }
  			},
  			'loader-dot-pulse': {
  				'0%, 100%': { opacity: '0.2', transform: 'scale(0.6)' },
  				'50%': { opacity: '1', transform: 'scale(1.2)' }
  			},
  			'loader-text-pulse': {
  				'0%, 100%': { opacity: '0.4' },
  				'50%': { opacity: '1' }
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
export default config
