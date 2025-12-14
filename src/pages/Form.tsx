import { useState, useMemo } from 'react'
import {
    FileText,
    Sparkles,
    CheckCircle2,
    AlertCircle,
    Download,
    Save,
    Wand2
} from 'lucide-react'
import { Button, Card, Input, Textarea, Select, Badge } from '../components/ui'
import { useStore } from '../store'
// Removed unused import
import type { FormField } from '../types'

// Sample visa form fields
const defaultFormFields: FormField[] = [
    { id: '1', name: 'fullName', label: 'Full Name (as in passport)', type: 'text', value: '', required: true, placeholder: 'John Michael Smith' },
    { id: '2', name: 'dateOfBirth', label: 'Date of Birth', type: 'date', value: '', required: true },
    { id: '3', name: 'nationality', label: 'Nationality', type: 'text', value: '', required: true, placeholder: 'United States' },
    { id: '4', name: 'passportNumber', label: 'Passport Number', type: 'text', value: '', required: true, placeholder: 'AB1234567' },
    { id: '5', name: 'passportIssueDate', label: 'Passport Issue Date', type: 'date', value: '', required: true },
    { id: '6', name: 'passportExpiryDate', label: 'Passport Expiry Date', type: 'date', value: '', required: true },
    { id: '7', name: 'email', label: 'Email Address', type: 'email', value: '', required: true, placeholder: 'john@example.com' },
    { id: '8', name: 'phone', label: 'Phone Number', type: 'phone', value: '', required: true, placeholder: '+1 234 567 8900' },
    { id: '9', name: 'address', label: 'Current Address', type: 'textarea', value: '', required: true, placeholder: '123 Main St, New York, NY 10001' },
    { id: '10', name: 'occupation', label: 'Occupation', type: 'text', value: '', required: false, placeholder: 'Software Engineer' },
    { id: '11', name: 'employer', label: 'Employer Name', type: 'text', value: '', required: false, placeholder: 'Tech Company Inc.' },
    { id: '12', name: 'purposeOfVisit', label: 'Purpose of Visit', type: 'select', value: '', required: true, options: ['Business', 'Tourism', 'Employment', 'Education', 'Family Visit'] },
    { id: '13', name: 'intendedDuration', label: 'Intended Duration of Stay', type: 'text', value: '', required: true, placeholder: '6 months' },
    { id: '14', name: 'arrivalDate', label: 'Intended Arrival Date', type: 'date', value: '', required: true },
    { id: '15', name: 'accommodationAddress', label: 'Accommodation Address in Destination', type: 'textarea', value: '', required: false, placeholder: 'Hotel or host address' },
]

export default function Form() {
    const { documents } = useStore()
    const [formFields, setFormFields] = useState<FormField[]>(defaultFormFields)
    const [isAutoFilling, setIsAutoFilling] = useState(false)
    const [autoFilledCount, setAutoFilledCount] = useState(0)

    // Get extracted data from processed documents
    const extractedData = useMemo(() => {
        const data: Record<string, string> = {}
        documents.forEach(doc => {
            if (doc.extractedData) {
                if (doc.extractedData.fullName) data.fullName = doc.extractedData.fullName
                if (doc.extractedData.dateOfBirth) data.dateOfBirth = doc.extractedData.dateOfBirth
                if (doc.extractedData.nationality) data.nationality = doc.extractedData.nationality
                if (doc.extractedData.documentNumber) data.passportNumber = doc.extractedData.documentNumber
                if (doc.extractedData.issueDate) data.passportIssueDate = doc.extractedData.issueDate
                if (doc.extractedData.expiryDate) data.passportExpiryDate = doc.extractedData.expiryDate
            }
        })
        return data
    }, [documents])

    const handleAutoFill = async () => {
        setIsAutoFilling(true)

        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 1500))

        let count = 0
        const updatedFields = formFields.map(field => {
            const value = extractedData[field.name]
            if (value) {
                count++
                return { ...field, value, autoFilledFrom: 'AI Extracted' }
            }
            return field
        })

        setFormFields(updatedFields)
        setAutoFilledCount(count)
        setIsAutoFilling(false)
    }

    const handleFieldChange = (id: string, value: string) => {
        setFormFields(prev =>
            prev.map(field =>
                field.id === id ? { ...field, value, autoFilledFrom: undefined } : field
            )
        )
    }

    const filledCount = formFields.filter(f => f.value).length
    const requiredCount = formFields.filter(f => f.required).length
    const requiredFilledCount = formFields.filter(f => f.required && f.value).length
    const isComplete = requiredFilledCount === requiredCount

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        alert('Form validation passed! In production, this would submit to the visa application portal.')
    }

    const handleExport = () => {
        const formData = formFields.reduce((acc, field) => {
            acc[field.name] = field.value
            return acc
        }, {} as Record<string, string>)

        const blob = new Blob([JSON.stringify(formData, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'visa-application-data.json'
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="section">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary-500/10 border border-primary-500/20">
                            <Sparkles className="w-4 h-4 text-primary-400" />
                            <span className="text-sm font-medium text-primary-400">AI Form Assistant</span>
                        </div>
                        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                            Visa Application Form
                        </h1>
                        <p className="text-dark-400 max-w-xl mx-auto">
                            Pre-fill your visa application with extracted document data. Review and edit before submission.
                        </p>
                    </div>

                    {/* Progress & Actions Bar */}
                    <Card variant="glass" padding="md" className="mb-8">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-6">
                                <div>
                                    <p className="text-sm text-dark-500 mb-1">Form Progress</p>
                                    <p className="font-semibold text-dark-100">
                                        {filledCount}/{formFields.length} fields
                                    </p>
                                </div>
                                <div className="w-px h-10 bg-dark-800 hidden sm:block" />
                                <div>
                                    <p className="text-sm text-dark-500 mb-1">Required Fields</p>
                                    <p className="font-semibold text-dark-100">
                                        {requiredFilledCount}/{requiredCount} complete
                                    </p>
                                </div>
                                {autoFilledCount > 0 && (
                                    <>
                                        <div className="w-px h-10 bg-dark-800 hidden sm:block" />
                                        <div>
                                            <p className="text-sm text-dark-500 mb-1">Auto-filled</p>
                                            <p className="font-semibold text-accent-400">
                                                {autoFilledCount} fields
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                <Button
                                    variant="secondary"
                                    onClick={handleAutoFill}
                                    isLoading={isAutoFilling}
                                    leftIcon={<Wand2 className="w-4 h-4" />}
                                    disabled={Object.keys(extractedData).length === 0}
                                >
                                    Auto-Fill from Documents
                                </Button>
                            </div>
                        </div>

                        {Object.keys(extractedData).length === 0 && (
                            <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                                <p className="text-sm text-yellow-400">
                                    <AlertCircle className="w-4 h-4 inline mr-2" />
                                    No documents processed yet. Upload documents to enable auto-fill.
                                </p>
                            </div>
                        )}
                    </Card>

                    {/* Form */}
                    <form onSubmit={handleSubmit}>
                        <Card variant="default" padding="lg">
                            <div className="space-y-6">
                                {/* Personal Information */}
                                <div>
                                    <h2 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
                                        <FileText className="w-5 h-5 text-primary-400" />
                                        Personal Information
                                    </h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {formFields.slice(0, 6).map(field => (
                                            <div key={field.id} className="relative">
                                                {field.type === 'textarea' ? (
                                                    <Textarea
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                        rows={3}
                                                    />
                                                ) : field.type === 'select' && field.options ? (
                                                    <Select
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        options={[
                                                            { value: '', label: 'Select...' },
                                                            ...field.options.map(opt => ({ value: opt, label: opt }))
                                                        ]}
                                                    />
                                                ) : (
                                                    <Input
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        type={field.type === 'date' ? 'date' : 'text'}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                    />
                                                )}
                                                {field.autoFilledFrom && (
                                                    <Badge
                                                        variant="success"
                                                        size="sm"
                                                        className="absolute -top-2 right-0"
                                                    >
                                                        AI Filled
                                                    </Badge>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-px bg-dark-800" />

                                {/* Contact Information */}
                                <div>
                                    <h2 className="text-lg font-semibold text-dark-100 mb-4">
                                        Contact Information
                                    </h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {formFields.slice(6, 9).map(field => (
                                            <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                                                {field.type === 'textarea' ? (
                                                    <Textarea
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                        rows={2}
                                                    />
                                                ) : (
                                                    <Input
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        type={field.type}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-px bg-dark-800" />

                                {/* Employment Information */}
                                <div>
                                    <h2 className="text-lg font-semibold text-dark-100 mb-4">
                                        Employment Information
                                    </h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {formFields.slice(9, 12).map(field => (
                                            <div key={field.id}>
                                                {field.type === 'select' && field.options ? (
                                                    <Select
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        options={[
                                                            { value: '', label: 'Select...' },
                                                            ...field.options.map(opt => ({ value: opt, label: opt }))
                                                        ]}
                                                    />
                                                ) : (
                                                    <Input
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-px bg-dark-800" />

                                {/* Travel Information */}
                                <div>
                                    <h2 className="text-lg font-semibold text-dark-100 mb-4">
                                        Travel Information
                                    </h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {formFields.slice(12).map(field => (
                                            <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                                                {field.type === 'textarea' ? (
                                                    <Textarea
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                        rows={2}
                                                    />
                                                ) : (
                                                    <Input
                                                        label={field.label + (field.required ? ' *' : '')}
                                                        type={field.type === 'date' ? 'date' : 'text'}
                                                        value={field.value}
                                                        onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                                        placeholder={field.placeholder}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-dark-800">
                                <div className="flex items-center gap-2">
                                    {isComplete ? (
                                        <>
                                            <CheckCircle2 className="w-5 h-5 text-accent-400" />
                                            <span className="text-sm text-accent-400">All required fields complete</span>
                                        </>
                                    ) : (
                                        <>
                                            <AlertCircle className="w-5 h-5 text-yellow-400" />
                                            <span className="text-sm text-yellow-400">
                                                {requiredCount - requiredFilledCount} required fields remaining
                                            </span>
                                        </>
                                    )}
                                </div>

                                <div className="flex items-center gap-3">
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        onClick={handleExport}
                                        leftIcon={<Download className="w-4 h-4" />}
                                    >
                                        Export Data
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={!isComplete}
                                        leftIcon={<Save className="w-4 h-4" />}
                                    >
                                        Save & Continue
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </form>
                </div>
            </div>
        </div>
    )
}
