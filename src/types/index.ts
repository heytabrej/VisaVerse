// Document types
export interface DocumentData {
    id: string
    type: DocumentType
    fileName: string
    fileUrl: string
    uploadedAt: string
    status: ProcessingStatus
    extractedData?: ExtractedData
    error?: string
}

export type DocumentType =
    | 'passport'
    | 'diploma'
    | 'bank_statement'
    | 'employment_letter'
    | 'photo'
    | 'other'

export type ProcessingStatus =
    | 'pending'
    | 'processing'
    | 'completed'
    | 'failed'

export interface ExtractedData {
    documentType: DocumentType
    fullName?: string
    documentNumber?: string
    issueDate?: string
    expiryDate?: string
    issuingCountry?: string
    nationality?: string
    dateOfBirth?: string
    gender?: string
    additionalInfo?: Record<string, string>
    confidence: number
}

// Visa requirements types
export interface VisaRequirement {
    id: string
    item: string
    priority: 'high' | 'medium' | 'low'
    category: RequirementCategory
    description?: string
    isCompleted: boolean
}

export type RequirementCategory =
    | 'documents'
    | 'forms'
    | 'fees'
    | 'interview'
    | 'medical'
    | 'other'

export interface VisaChecklistResponse {
    origin: string
    destination: string
    visaType: string
    checklist: VisaRequirement[]
    estimatedTimeline: string
    estimatedCost: string
    notes: string
    processingTime: string
    successRate?: string
}

// Chat types
export interface ChatMessage {
    id: string
    role: 'user' | 'assistant'
    content: string
    timestamp: string
    isLoading?: boolean
}

// Form types
export interface FormField {
    id: string
    name: string
    label: string
    type: 'text' | 'date' | 'select' | 'textarea' | 'email' | 'phone'
    value: string
    placeholder?: string
    required: boolean
    options?: string[]
    validation?: ValidationRule
    autoFilledFrom?: string
    error?: string
}

export interface ValidationRule {
    pattern?: string
    minLength?: number
    maxLength?: number
    custom?: (value: string) => string | null
}

export interface VisaForm {
    id: string
    name: string
    country: string
    visaType: string
    fields: FormField[]
    lastUpdated: string
}

// Progress types
export interface UserProgress {
    documentsUploaded: number
    documentsProcessed: number
    requirementsCompleted: number
    totalRequirements: number
    formsStarted: number
    formsCompleted: number
    overallProgress: number
    lastActivity: string
}

export interface ProgressStep {
    id: string
    title: string
    description: string
    status: 'pending' | 'in_progress' | 'completed'
    completedAt?: string
}

// User profile types
export interface UserProfile {
    nationality: string
    currentCountry: string
    destination: string
    visaType: string
    purpose: string
    travelDate?: string
    occupation?: string
    education?: string
}

// API response types
export interface ApiResponse<T> {
    success: boolean
    data?: T
    error?: string
    message?: string
}

// Country data
export interface Country {
    code: string
    name: string
    flag: string
}

// Language types
export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh'

export interface LanguageOption {
    code: Language
    name: string
    nativeName: string
    flag: string
}
