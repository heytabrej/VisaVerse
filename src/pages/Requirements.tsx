import { useState, useRef, useEffect } from 'react'
import {
    Send,
    Sparkles,
    Bot,
    User,
    CheckCircle2,
    Circle,
    Clock,
    DollarSign,
    FileText,
    Loader2
} from 'lucide-react'
import { Button, Card, Input, Badge, Select } from '../components/ui'
import { useStore } from '../store'
import { mockService } from '../services/api'
import { cn, generateId } from '../lib/utils'
import type { ChatMessage, VisaRequirement } from '../types'

const countries = [
    { value: 'united_states', label: '🇺🇸 United States' },
    { value: 'canada', label: '🇨🇦 Canada' },
    { value: 'united_kingdom', label: '🇬🇧 United Kingdom' },
    { value: 'germany', label: '🇩🇪 Germany' },
    { value: 'australia', label: '🇦🇺 Australia' },
    { value: 'france', label: '🇫🇷 France' },
    { value: 'japan', label: '🇯🇵 Japan' },
    { value: 'singapore', label: '🇸🇬 Singapore' },
]

const visaTypes = [
    { value: 'work', label: 'Work Visa' },
    { value: 'student', label: 'Student Visa' },
    { value: 'tourist', label: 'Tourist Visa' },
    { value: 'business', label: 'Business Visa' },
    { value: 'family', label: 'Family Visa' },
]

export default function Requirements() {
    const { chatMessages, addChatMessage, currentChecklist, setChecklist, toggleRequirement } = useStore()
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [origin, setOrigin] = useState('united_states')
    const [destination, setDestination] = useState('canada')
    const [visaType, setVisaType] = useState('work')
    const [showQuickForm, setShowQuickForm] = useState(true)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [chatMessages])

    const handleSendMessage = async () => {
        if (!input.trim()) return

        const userMessage: ChatMessage = {
            id: generateId(),
            role: 'user',
            content: input,
            timestamp: new Date().toISOString(),
        }
        addChatMessage(userMessage)
        setInput('')
        setIsLoading(true)

        try {
            const response = await mockService.chatResponse(input)
            const assistantMessage: ChatMessage = {
                id: generateId(),
                role: 'assistant',
                content: response,
                timestamp: new Date().toISOString(),
            }
            addChatMessage(assistantMessage)
        } catch (error) {
            const errorMessage: ChatMessage = {
                id: generateId(),
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date().toISOString(),
            }
            addChatMessage(errorMessage)
        } finally {
            setIsLoading(false)
        }
    }

    const handleQuickGenerate = async () => {
        setShowQuickForm(false)
        setIsLoading(true)

        const originLabel = countries.find(c => c.value === origin)?.label || origin
        const destLabel = countries.find(c => c.value === destination)?.label || destination
        const visaLabel = visaTypes.find(v => v.value === visaType)?.label || visaType

        const userMessage: ChatMessage = {
            id: generateId(),
            role: 'user',
            content: `I want to apply for a ${visaLabel} to ${destLabel} from ${originLabel}`,
            timestamp: new Date().toISOString(),
        }
        addChatMessage(userMessage)

        try {
            const checklist = await mockService.generateRequirements(
                originLabel,
                destLabel,
                visaLabel
            )
            setChecklist(checklist)

            const assistantMessage: ChatMessage = {
                id: generateId(),
                role: 'assistant',
                content: `I've generated a personalized checklist for your ${visaLabel} to ${destLabel}. You have ${checklist.checklist.length} requirements to complete.\n\n**Estimated Timeline:** ${checklist.estimatedTimeline}\n**Estimated Cost:** ${checklist.estimatedCost}\n\nCheck the requirements panel on the right to track your progress!`,
                timestamp: new Date().toISOString(),
            }
            addChatMessage(assistantMessage)
        } catch (error) {
            const errorMessage: ChatMessage = {
                id: generateId(),
                role: 'assistant',
                content: 'Sorry, I couldn\'t generate the requirements. Please try again.',
                timestamp: new Date().toISOString(),
            }
            addChatMessage(errorMessage)
        } finally {
            setIsLoading(false)
        }
    }

    const getPriorityColor = (priority: VisaRequirement['priority']) => {
        switch (priority) {
            case 'high': return 'danger'
            case 'medium': return 'warning'
            case 'low': return 'default'
        }
    }

    const completedCount = currentChecklist?.checklist.filter(r => r.isCompleted).length || 0
    const totalCount = currentChecklist?.checklist.length || 0

    return (
        <div className="section">
            <div className="container-custom">
                <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
                    {/* Chat Section */}
                    <div className="lg:col-span-3">
                        <Card variant="default" padding="none" className="h-[calc(100vh-12rem)] flex flex-col">
                            {/* Header */}
                            <div className="p-4 border-b border-dark-800 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-dark-100">Visa Requirements Assistant</h2>
                                    <p className="text-xs text-dark-500">Ask me about visa requirements for any country</p>
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                                {/* Welcome message */}
                                {chatMessages.length === 0 && showQuickForm && (
                                    <div className="space-y-6">
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                                                <Bot className="w-4 h-4 text-primary-400" />
                                            </div>
                                            <div className="bg-dark-800/50 rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                                                <p className="text-dark-200">
                                                    Hello! I'm your AI visa assistant. I can help you understand visa requirements for any country.
                                                    Use the quick form below or ask me anything!
                                                </p>
                                            </div>
                                        </div>

                                        {/* Quick Form */}
                                        <Card variant="glass" padding="md" className="mx-4">
                                            <h3 className="font-medium text-dark-100 mb-4 flex items-center gap-2">
                                                <Sparkles className="w-4 h-4 text-primary-400" />
                                                Quick Requirement Generator
                                            </h3>
                                            <div className="grid gap-4">
                                                <Select
                                                    label="From (Origin)"
                                                    options={countries}
                                                    value={origin}
                                                    onChange={(e) => setOrigin(e.target.value)}
                                                />
                                                <Select
                                                    label="To (Destination)"
                                                    options={countries}
                                                    value={destination}
                                                    onChange={(e) => setDestination(e.target.value)}
                                                />
                                                <Select
                                                    label="Visa Type"
                                                    options={visaTypes}
                                                    value={visaType}
                                                    onChange={(e) => setVisaType(e.target.value)}
                                                />
                                                <Button onClick={handleQuickGenerate} isLoading={isLoading}>
                                                    Generate Requirements
                                                </Button>
                                            </div>
                                        </Card>
                                    </div>
                                )}

                                {chatMessages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={cn(
                                            'flex gap-3',
                                            message.role === 'user' && 'flex-row-reverse'
                                        )}
                                    >
                                        <div className={cn(
                                            'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                                            message.role === 'user'
                                                ? 'bg-accent-500/20'
                                                : 'bg-primary-500/20'
                                        )}>
                                            {message.role === 'user'
                                                ? <User className="w-4 h-4 text-accent-400" />
                                                : <Bot className="w-4 h-4 text-primary-400" />
                                            }
                                        </div>
                                        <div className={cn(
                                            'rounded-2xl p-4 max-w-[85%]',
                                            message.role === 'user'
                                                ? 'bg-primary-600/20 rounded-tr-sm'
                                                : 'bg-dark-800/50 rounded-tl-sm'
                                        )}>
                                            <p className="text-dark-200 whitespace-pre-wrap">{message.content}</p>
                                        </div>
                                    </div>
                                ))}

                                {isLoading && (
                                    <div className="flex gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center">
                                            <Bot className="w-4 h-4 text-primary-400" />
                                        </div>
                                        <div className="bg-dark-800/50 rounded-2xl rounded-tl-sm p-4">
                                            <Loader2 className="w-5 h-5 text-primary-400 animate-spin" />
                                        </div>
                                    </div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div className="p-4 border-t border-dark-800">
                                <div className="flex gap-3">
                                    <Input
                                        placeholder="Ask about visa requirements..."
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    />
                                    <Button
                                        onClick={handleSendMessage}
                                        disabled={!input.trim() || isLoading}
                                        className="px-4"
                                    >
                                        <Send className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Checklist Panel */}
                    <div className="lg:col-span-2">
                        <Card variant="default" padding="md" className="lg:sticky lg:top-20">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-lg font-semibold">Requirements Checklist</h2>
                                {currentChecklist && (
                                    <Badge variant="primary">{completedCount}/{totalCount}</Badge>
                                )}
                            </div>

                            {currentChecklist ? (
                                <div className="space-y-6">
                                    {/* Summary */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 bg-dark-800/50 rounded-xl">
                                            <div className="flex items-center gap-2 text-dark-500 text-xs mb-1">
                                                <Clock className="w-3 h-3" />
                                                Timeline
                                            </div>
                                            <p className="font-medium text-dark-200">{currentChecklist.estimatedTimeline}</p>
                                        </div>
                                        <div className="p-3 bg-dark-800/50 rounded-xl">
                                            <div className="flex items-center gap-2 text-dark-500 text-xs mb-1">
                                                <DollarSign className="w-3 h-3" />
                                                Cost
                                            </div>
                                            <p className="font-medium text-dark-200">{currentChecklist.estimatedCost}</p>
                                        </div>
                                    </div>

                                    {/* Progress */}
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-dark-500">Progress</span>
                                            <span className="text-primary-400">{Math.round((completedCount / totalCount) * 100)}%</span>
                                        </div>
                                        <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
                                                style={{ width: `${(completedCount / totalCount) * 100}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Checklist Items */}
                                    <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                                        {currentChecklist.checklist.map((req) => (
                                            <div
                                                key={req.id}
                                                onClick={() => toggleRequirement(req.id)}
                                                className={cn(
                                                    'flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all',
                                                    req.isCompleted
                                                        ? 'bg-accent-500/10 border border-accent-500/20'
                                                        : 'bg-dark-800/30 hover:bg-dark-800/50 border border-transparent'
                                                )}
                                            >
                                                {req.isCompleted ? (
                                                    <CheckCircle2 className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                                                ) : (
                                                    <Circle className="w-5 h-5 text-dark-600 flex-shrink-0 mt-0.5" />
                                                )}
                                                <div className="flex-1 min-w-0">
                                                    <p className={cn(
                                                        'text-sm',
                                                        req.isCompleted ? 'text-dark-400 line-through' : 'text-dark-200'
                                                    )}>
                                                        {req.item}
                                                    </p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <Badge variant={getPriorityColor(req.priority)} size="sm">
                                                            {req.priority}
                                                        </Badge>
                                                        <span className="text-xs text-dark-600 capitalize">{req.category}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-2xl bg-dark-800/50 mx-auto mb-4 flex items-center justify-center">
                                        <FileText className="w-8 h-8 text-dark-500" />
                                    </div>
                                    <h3 className="font-medium text-dark-300 mb-2">No checklist yet</h3>
                                    <p className="text-sm text-dark-500">
                                        Generate requirements to see your checklist
                                    </p>
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
