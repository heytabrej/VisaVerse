import { Link, useLocation } from 'react-router-dom'
import {
    Home,
    Upload,
    FileText,
    ClipboardList,
    LayoutDashboard,
    Globe,
    Menu,
    X
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '../../lib/utils'
import { useStore } from '../../store'
import type { Language } from '../../types'

const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Upload', href: '/upload', icon: Upload },
    { name: 'Requirements', href: '/requirements', icon: ClipboardList },
    { name: 'Form', href: '/form', icon: FileText },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
]

const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
]

interface LayoutProps {
    children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    const location = useLocation()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [langMenuOpen, setLangMenuOpen] = useState(false)
    const { language, setLanguage, progress } = useStore()

    const currentLang = languages.find(l => l.code === language) || languages[0]

    return (
        <div className="min-h-screen mesh-gradient">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-dark-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow">
                                <span className="font-display font-bold text-white text-lg">D</span>
                            </div>
                            <span className="font-display font-bold text-xl text-dark-50 hidden sm:block">
                                DocFlow<span className="text-primary-400">AI</span>
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navigation.map((item) => {
                                const isActive = location.pathname === item.href
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className={cn(
                                            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                                            isActive
                                                ? 'bg-primary-500/20 text-primary-400'
                                                : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800/50'
                                        )}
                                    >
                                        <item.icon className="w-4 h-4" />
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </nav>

                        {/* Right side */}
                        <div className="flex items-center gap-3">
                            {/* Progress indicator */}
                            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-800/50 border border-dark-700">
                                <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
                                <span className="text-xs text-dark-400">
                                    {progress.overallProgress}% Complete
                                </span>
                            </div>

                            {/* Language selector */}
                            <div className="relative">
                                <button
                                    onClick={() => setLangMenuOpen(!langMenuOpen)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800/50 border border-dark-700 hover:border-dark-600 transition-colors"
                                >
                                    <Globe className="w-4 h-4 text-dark-400" />
                                    <span className="text-sm hidden sm:inline">{currentLang.flag}</span>
                                </button>

                                {langMenuOpen && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setLangMenuOpen(false)}
                                        />
                                        <div className="absolute right-0 mt-2 w-40 py-2 bg-dark-900 border border-dark-700 rounded-xl shadow-xl z-50">
                                            {languages.map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    onClick={() => {
                                                        setLanguage(lang.code)
                                                        setLangMenuOpen(false)
                                                    }}
                                                    className={cn(
                                                        'w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors',
                                                        language === lang.code
                                                            ? 'bg-primary-500/20 text-primary-400'
                                                            : 'text-dark-300 hover:bg-dark-800'
                                                    )}
                                                >
                                                    <span>{lang.flag}</span>
                                                    <span>{lang.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden p-2 rounded-lg hover:bg-dark-800/50 transition-colors"
                            >
                                {mobileMenuOpen ? (
                                    <X className="w-5 h-5 text-dark-400" />
                                ) : (
                                    <Menu className="w-5 h-5 text-dark-400" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-dark-800/50 bg-dark-950/95 backdrop-blur-xl">
                        <nav className="px-4 py-4 space-y-1">
                            {navigation.map((item) => {
                                const isActive = location.pathname === item.href
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={cn(
                                            'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200',
                                            isActive
                                                ? 'bg-primary-500/20 text-primary-400'
                                                : 'text-dark-400 hover:text-dark-50 hover:bg-dark-800/50'
                                        )}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>
                )}
            </header>

            {/* Main content */}
            <main className="pt-16 min-h-screen">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-dark-800/50 py-8 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
                                <span className="font-display font-bold text-white text-sm">D</span>
                            </div>
                            <span className="text-sm text-dark-400">
                                © 2024 DocFlow AI. Built for VisaVerse Hackathon.
                            </span>
                        </div>
                        <div className="flex items-center gap-6">
                            <a href="#" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                                Terms
                            </a>
                            <a href="#" className="text-sm text-dark-500 hover:text-dark-300 transition-colors">
                                Contact
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
