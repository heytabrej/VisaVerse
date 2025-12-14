import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
    FileText,
    ClipboardList,
    CheckCircle2,
    Clock,
    TrendingUp,
    ArrowRight,
    Upload,
    Sparkles,
    Calendar,
    Target
} from 'lucide-react'
import { Button, Card, Progress, Badge } from '../components/ui'
import { useStore } from '../store'
import { formatRelativeTime } from '../lib/utils'

export default function Dashboard() {
    const { documents, currentChecklist } = useStore()

    const stats = useMemo(() => {
        const completedDocs = documents.filter(d => d.status === 'completed').length
        const completedReqs = currentChecklist?.checklist.filter(r => r.isCompleted).length || 0
        const totalReqs = currentChecklist?.checklist.length || 0

        return {
            documentsUploaded: documents.length,
            documentsProcessed: completedDocs,
            requirementsCompleted: completedReqs,
            totalRequirements: totalReqs,
            overallProgress: totalReqs > 0
                ? Math.round(((completedDocs * 0.3 + completedReqs * 0.7) / (documents.length * 0.3 + totalReqs * 0.7)) * 100)
                : documents.length > 0 ? 30 : 0
        }
    }, [documents, currentChecklist])

    const recentActivity = useMemo(() => {
        const activities: { id: string; text: string; time: string; type: 'success' | 'info' | 'warning' }[] = []

        documents.slice(-3).reverse().forEach(doc => {
            if (doc.status === 'completed') {
                activities.push({
                    id: doc.id,
                    text: `Processed: ${doc.fileName}`,
                    time: doc.uploadedAt,
                    type: 'success'
                })
            } else if (doc.status === 'processing') {
                activities.push({
                    id: doc.id,
                    text: `Processing: ${doc.fileName}`,
                    time: doc.uploadedAt,
                    type: 'info'
                })
            }
        })

        if (currentChecklist) {
            activities.push({
                id: 'checklist',
                text: `Generated ${currentChecklist.checklist.length} requirements for ${currentChecklist.destination}`,
                time: new Date().toISOString(),
                type: 'info'
            })
        }

        return activities.slice(0, 5)
    }, [documents, currentChecklist])

    const progressSteps = [
        {
            id: 'docs',
            title: 'Upload Documents',
            description: 'Upload passport, diplomas, and supporting documents',
            status: documents.length > 0 ? 'completed' : 'pending',
            href: '/upload'
        },
        {
            id: 'process',
            title: 'AI Processing',
            description: 'AI extracts information from your documents',
            status: documents.some(d => d.status === 'completed') ? 'completed' : documents.length > 0 ? 'in_progress' : 'pending',
            href: '/upload'
        },
        {
            id: 'requirements',
            title: 'Get Requirements',
            description: 'Generate personalized visa requirements checklist',
            status: currentChecklist ? 'completed' : 'pending',
            href: '/requirements'
        },
        {
            id: 'form',
            title: 'Fill Application',
            description: 'Complete visa application with AI assistance',
            status: 'pending',
            href: '/form'
        },
    ]

    return (
        <div className="section">
            <div className="container-custom">
                {/* Header */}
                <div className="mb-10">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="font-display text-3xl font-bold mb-2">Your Dashboard</h1>
                            <p className="text-dark-400">Track your visa application progress</p>
                        </div>
                        <Link to="/upload">
                            <Button leftIcon={<Upload className="w-4 h-4" />}>
                                Upload New Document
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card variant="hover" padding="md">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-dark-500 mb-1">Documents</p>
                                <p className="text-3xl font-bold text-dark-100">{stats.documentsUploaded}</p>
                                <p className="text-xs text-dark-500 mt-1">{stats.documentsProcessed} processed</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                                <FileText className="w-5 h-5 text-primary-400" />
                            </div>
                        </div>
                    </Card>

                    <Card variant="hover" padding="md">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-dark-500 mb-1">Requirements</p>
                                <p className="text-3xl font-bold text-dark-100">
                                    {stats.requirementsCompleted}/{stats.totalRequirements}
                                </p>
                                <p className="text-xs text-dark-500 mt-1">completed</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
                                <ClipboardList className="w-5 h-5 text-accent-400" />
                            </div>
                        </div>
                    </Card>

                    <Card variant="hover" padding="md">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-dark-500 mb-1">Overall Progress</p>
                                <p className="text-3xl font-bold text-dark-100">{stats.overallProgress}%</p>
                                <Progress value={stats.overallProgress} size="sm" className="mt-2" />
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                                <TrendingUp className="w-5 h-5 text-purple-400" />
                            </div>
                        </div>
                    </Card>

                    <Card variant="hover" padding="md">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-dark-500 mb-1">Est. Completion</p>
                                <p className="text-3xl font-bold text-dark-100">
                                    {currentChecklist?.estimatedTimeline || '—'}
                                </p>
                                <p className="text-xs text-dark-500 mt-1">timeline</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                                <Clock className="w-5 h-5 text-orange-400" />
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Progress Timeline */}
                    <div className="lg:col-span-2">
                        <Card variant="default" padding="lg">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                                    <Target className="w-5 h-5 text-primary-400" />
                                    Application Progress
                                </h2>
                                <Badge variant="primary">
                                    {progressSteps.filter(s => s.status === 'completed').length}/{progressSteps.length} steps
                                </Badge>
                            </div>

                            <div className="space-y-4">
                                {progressSteps.map((step, index) => (
                                    <Link
                                        key={step.id}
                                        to={step.href}
                                        className="block"
                                    >
                                        <div className={`flex gap-4 p-4 rounded-xl transition-all ${step.status === 'completed'
                                            ? 'bg-accent-500/10 border border-accent-500/20'
                                            : step.status === 'in_progress'
                                                ? 'bg-primary-500/10 border border-primary-500/20'
                                                : 'bg-dark-800/30 hover:bg-dark-800/50 border border-transparent'
                                            }`}>
                                            <div className="flex flex-col items-center">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.status === 'completed'
                                                    ? 'bg-accent-500 text-white'
                                                    : step.status === 'in_progress'
                                                        ? 'bg-primary-500 text-white'
                                                        : 'bg-dark-700 text-dark-400'
                                                    }`}>
                                                    {step.status === 'completed' ? (
                                                        <CheckCircle2 className="w-5 h-5" />
                                                    ) : (
                                                        <span className="font-semibold">{index + 1}</span>
                                                    )}
                                                </div>
                                                {index < progressSteps.length - 1 && (
                                                    <div className={`w-0.5 h-8 mt-2 ${step.status === 'completed' ? 'bg-accent-500/50' : 'bg-dark-700'
                                                        }`} />
                                                )}
                                            </div>
                                            <div className="flex-1 pt-1">
                                                <div className="flex items-center justify-between">
                                                    <h3 className={`font-medium ${step.status === 'completed' ? 'text-accent-400' : 'text-dark-200'
                                                        }`}>
                                                        {step.title}
                                                    </h3>
                                                    <ArrowRight className="w-4 h-4 text-dark-500" />
                                                </div>
                                                <p className="text-sm text-dark-500 mt-1">{step.description}</p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Recent Activity */}
                        <Card variant="default" padding="md">
                            <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-primary-400" />
                                Recent Activity
                            </h2>

                            {recentActivity.length > 0 ? (
                                <div className="space-y-3">
                                    {recentActivity.map(activity => (
                                        <div
                                            key={activity.id}
                                            className="flex items-start gap-3 p-3 bg-dark-800/30 rounded-lg"
                                        >
                                            <div className={`w-2 h-2 rounded-full mt-2 ${activity.type === 'success'
                                                ? 'bg-accent-500'
                                                : activity.type === 'warning'
                                                    ? 'bg-yellow-500'
                                                    : 'bg-primary-500'
                                                }`} />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm text-dark-300 truncate">{activity.text}</p>
                                                <p className="text-xs text-dark-500 mt-0.5">
                                                    {formatRelativeTime(activity.time)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <div className="w-12 h-12 rounded-xl bg-dark-800/50 mx-auto mb-3 flex items-center justify-center">
                                        <Clock className="w-6 h-6 text-dark-500" />
                                    </div>
                                    <p className="text-sm text-dark-500">No recent activity</p>
                                </div>
                            )}
                        </Card>

                        {/* Quick Actions */}
                        <Card variant="glass" padding="md">
                            <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-primary-400" />
                                Quick Actions
                            </h2>

                            <div className="space-y-2">
                                <Link to="/upload" className="block">
                                    <Button variant="secondary" className="w-full justify-start" leftIcon={<Upload className="w-4 h-4" />}>
                                        Upload Document
                                    </Button>
                                </Link>
                                <Link to="/requirements" className="block">
                                    <Button variant="secondary" className="w-full justify-start" leftIcon={<ClipboardList className="w-4 h-4" />}>
                                        Get Requirements
                                    </Button>
                                </Link>
                                <Link to="/form" className="block">
                                    <Button variant="secondary" className="w-full justify-start" leftIcon={<FileText className="w-4 h-4" />}>
                                        Fill Application
                                    </Button>
                                </Link>
                            </div>
                        </Card>

                        {/* Checklist Summary */}
                        {currentChecklist && (
                            <Card variant="default" padding="md">
                                <h2 className="font-display text-lg font-semibold mb-4">
                                    Checklist Summary
                                </h2>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-dark-500">Destination</span>
                                        <span className="text-dark-200">{currentChecklist.destination}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-dark-500">Visa Type</span>
                                        <span className="text-dark-200">{currentChecklist.visaType}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-dark-500">Est. Cost</span>
                                        <span className="text-dark-200">{currentChecklist.estimatedCost}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-dark-500">Timeline</span>
                                        <span className="text-dark-200">{currentChecklist.estimatedTimeline}</span>
                                    </div>

                                    <div className="pt-3 border-t border-dark-800">
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-dark-500">Progress</span>
                                            <span className="text-primary-400">
                                                {stats.requirementsCompleted}/{stats.totalRequirements}
                                            </span>
                                        </div>
                                        <Progress value={(stats.requirementsCompleted / stats.totalRequirements) * 100} size="sm" />
                                    </div>
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
