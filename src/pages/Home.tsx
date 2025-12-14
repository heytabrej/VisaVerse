import { Link } from 'react-router-dom'
import {
    FileText,
    Upload,
    ClipboardList,
    Sparkles,
    ArrowRight,
    CheckCircle2,
    Globe2,
    Shield,
    Zap,
    Clock
} from 'lucide-react'
import { Button, Card } from '../components/ui'

const features = [
    {
        icon: Upload,
        title: 'Smart Document Upload',
        description: 'Upload passports, diplomas, and documents. Our AI extracts key information instantly.',
        color: 'from-primary-500 to-purple-500',
    },
    {
        icon: ClipboardList,
        title: 'AI Requirement Analysis',
        description: 'Get personalized visa checklists for any country. 47+ requirements analyzed in seconds.',
        color: 'from-accent-500 to-teal-500',
    },
    {
        icon: FileText,
        title: 'Form Pre-fill Assistant',
        description: 'Auto-populate visa forms with extracted data. Save hours of manual entry.',
        color: 'from-orange-500 to-pink-500',
    },
    {
        icon: Sparkles,
        title: 'Progress Dashboard',
        description: 'Track your application status. Visual completion indicators and smart reminders.',
        color: 'from-blue-500 to-primary-500',
    },
]

const stats = [
    { value: '45M+', label: 'Migrants Helped' },
    { value: '195', label: 'Countries Covered' },
    { value: '95%', label: 'Accuracy Rate' },
    { value: '80%', label: 'Time Saved' },
]

const benefits = [
    { icon: Zap, text: 'Process documents in under 10 seconds' },
    { icon: Globe2, text: 'Supports 15+ languages' },
    { icon: Shield, text: 'Bank-level encryption for your data' },
    { icon: Clock, text: 'Save 20-30 hours per application' },
]

export default function Home() {
    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32">
                {/* Background gradient orbs */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-primary-500/10 border border-primary-500/20">
                            <Sparkles className="w-4 h-4 text-primary-400" />
                            <span className="text-sm font-medium text-primary-400">
                                AI-Powered Visa Assistant
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            Navigate Visa Applications
                            <span className="block gradient-text">With AI Intelligence</span>
                        </h1>

                        {/* Subheading */}
                        <p className="text-lg sm:text-xl text-dark-400 mb-10 max-w-2xl mx-auto text-balance">
                            DocFlow AI processes your documents, generates personalized requirements,
                            and pre-fills forms automatically. Your complete visa journey, simplified.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/upload">
                                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                    Start Processing
                                </Button>
                            </Link>
                            <Link to="/requirements">
                                <Button variant="secondary" size="lg">
                                    Check Requirements
                                </Button>
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-dark-800/50">
                            {stats.map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-dark-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section relative">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                            Everything You Need
                        </h2>
                        <p className="text-dark-400 max-w-2xl mx-auto">
                            From document processing to form submission, DocFlow AI handles your entire visa journey.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                        {features.map((feature, index) => (
                            <Card
                                key={feature.title}
                                variant="hover"
                                padding="lg"
                                className="group"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="font-display text-xl font-semibold mb-3 text-dark-50">
                                    {feature.title}
                                </h3>
                                <p className="text-dark-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="section relative">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div>
                            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
                                Why Choose <span className="gradient-text">DocFlow AI</span>?
                            </h2>
                            <p className="text-dark-400 mb-8 leading-relaxed">
                                We've helped thousands of professionals, students, and travelers navigate
                                complex visa processes. Our AI technology reduces errors and saves time.
                            </p>

                            <div className="space-y-4">
                                {benefits.map((benefit) => (
                                    <div key={benefit.text} className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                                            <benefit.icon className="w-5 h-5 text-accent-400" />
                                        </div>
                                        <span className="text-dark-300">{benefit.text}</span>
                                    </div>
                                ))}
                            </div>

                            <Link to="/dashboard" className="inline-block mt-8">
                                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                                    View Dashboard
                                </Button>
                            </Link>
                        </div>

                        {/* Demo Card */}
                        <Card variant="glass" padding="none" className="overflow-hidden">
                            <div className="p-6 border-b border-dark-800/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                    <span className="ml-4 text-sm text-dark-500">Document Analysis</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent-400" />
                                        <span className="text-dark-300">Passport verified</span>
                                        <span className="ml-auto text-xs text-dark-500">0.3s</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent-400" />
                                        <span className="text-dark-300">Name extracted: John M. Smith</span>
                                        <span className="ml-auto text-xs text-dark-500">0.5s</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent-400" />
                                        <span className="text-dark-300">Expiry: March 2030</span>
                                        <span className="ml-auto text-xs text-dark-500">0.7s</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent-400" />
                                        <span className="text-dark-300">Nationality: United States</span>
                                        <span className="ml-auto text-xs text-dark-500">0.9s</span>
                                    </div>
                                    <div className="pt-4 border-t border-dark-800/50">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-dark-500">Confidence Score</span>
                                            <span className="text-accent-400 font-medium">95%</span>
                                        </div>
                                        <div className="mt-2 h-2 bg-dark-800 rounded-full overflow-hidden">
                                            <div className="h-full w-[95%] bg-gradient-to-r from-accent-500 to-accent-400 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section">
                <div className="container-custom">
                    <Card variant="default" padding="none" className="overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-purple-600/10 to-accent-600/20" />
                        <div className="relative p-8 md:p-12 lg:p-16 text-center">
                            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                                Ready to Start Your Journey?
                            </h2>
                            <p className="text-dark-400 max-w-xl mx-auto mb-8">
                                Join thousands of users who've simplified their visa applications with DocFlow AI.
                            </p>
                            <Link to="/upload">
                                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                    Upload Your First Document
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </section>
        </div>
    )
}
