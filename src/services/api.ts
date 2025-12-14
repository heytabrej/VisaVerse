import type {
    ApiResponse,
    DocumentData,
    ExtractedData,
    VisaChecklistResponse,
    UserProgress
} from '../types'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Helper for API calls with error handling
async function apiCall<T>(
    endpoint: string,
    options?: RequestInit
): Promise<ApiResponse<T>> {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
        })

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Request failed' }))
            return { success: false, error: error.message || `HTTP ${response.status}` }
        }

        const data = await response.json()
        return { success: true, data }
    } catch (error) {
        console.error('API Error:', error)
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Network error'
        }
    }
}

// Document services
export const documentService = {
    upload: async (file: File): Promise<ApiResponse<{ url: string; id: string }>> => {
        const formData = new FormData()
        formData.append('file', file)

        try {
            const response = await fetch(`${API_BASE}/api/documents/upload`, {
                method: 'POST',
                body: formData,
            })

            if (!response.ok) {
                return { success: false, error: 'Upload failed' }
            }

            const data = await response.json()
            return { success: true, data }
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Upload failed'
            }
        }
    },

    process: async (documentId: string): Promise<ApiResponse<ExtractedData>> => {
        return apiCall<ExtractedData>(`/api/documents/process`, {
            method: 'POST',
            body: JSON.stringify({ documentId }),
        })
    },

    getAll: async (): Promise<ApiResponse<DocumentData[]>> => {
        return apiCall<DocumentData[]>('/api/documents')
    },

    delete: async (id: string): Promise<ApiResponse<void>> => {
        return apiCall<void>(`/api/documents/${id}`, {
            method: 'DELETE',
        })
    },
}

// Requirements services
export const requirementsService = {
    generate: async (params: {
        origin: string
        destination: string
        visaType: string
        profile?: Record<string, string>
    }): Promise<ApiResponse<VisaChecklistResponse>> => {
        return apiCall<VisaChecklistResponse>('/api/requirements/generate', {
            method: 'POST',
            body: JSON.stringify(params),
        })
    },

    getCached: async (
        country: string,
        visaType: string
    ): Promise<ApiResponse<VisaChecklistResponse>> => {
        return apiCall<VisaChecklistResponse>(
            `/api/requirements/${encodeURIComponent(country)}/${encodeURIComponent(visaType)}`
        )
    },
}

// Form services
export const formService = {
    validate: async (formData: Record<string, string>): Promise<ApiResponse<{
        isValid: boolean
        errors: Record<string, string>
    }>> => {
        return apiCall('/api/forms/validate', {
            method: 'POST',
            body: JSON.stringify(formData),
        })
    },

    getTemplate: async (country: string, visaType: string) => {
        return apiCall(`/api/forms/template/${country}/${visaType}`)
    },
}

// Progress services
export const progressService = {
    get: async (): Promise<ApiResponse<UserProgress>> => {
        return apiCall<UserProgress>('/api/progress')
    },

    update: async (progress: Partial<UserProgress>): Promise<ApiResponse<UserProgress>> => {
        return apiCall<UserProgress>('/api/progress', {
            method: 'PUT',
            body: JSON.stringify(progress),
        })
    },
}

// Chat/AI services
export const chatService = {
    sendMessage: async (message: string, context?: {
        documents?: DocumentData[]
        checklist?: VisaChecklistResponse
    }): Promise<ApiResponse<{ response: string }>> => {
        return apiCall('/api/chat', {
            method: 'POST',
            body: JSON.stringify({ message, context }),
        })
    },
}

// Mock data for demo purposes when backend is not available
export const mockService = {
    processDocument: async (file: File): Promise<ExtractedData> => {
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000))

        const isPassport = file.name.toLowerCase().includes('passport')

        return {
            documentType: isPassport ? 'passport' : 'other',
            fullName: 'John Michael Smith',
            documentNumber: isPassport ? 'AB1234567' : 'DOC-2024-001',
            issueDate: '2020-03-15',
            expiryDate: '2030-03-14',
            issuingCountry: 'United States',
            nationality: 'American',
            dateOfBirth: '1990-05-20',
            gender: 'Male',
            confidence: 0.95,
            additionalInfo: {
                placeOfBirth: 'New York, USA',
            },
        }
    },

    generateRequirements: async (
        origin: string,
        destination: string,
        visaType: string
    ): Promise<VisaChecklistResponse> => {
        await new Promise(resolve => setTimeout(resolve, 1500))

        return {
            origin,
            destination,
            visaType,
            estimatedTimeline: '4-8 weeks',
            estimatedCost: '$190 - $350',
            processingTime: '15-30 business days',
            successRate: '87%',
            notes: `Requirements for ${visaType} visa to ${destination} from ${origin}. Processing times may vary based on application volume.`,
            checklist: [
                { id: '1', item: 'Valid passport (at least 6 months validity)', priority: 'high', category: 'documents', isCompleted: false },
                { id: '2', item: 'Completed visa application form', priority: 'high', category: 'forms', isCompleted: false },
                { id: '3', item: 'Two recent passport-size photographs', priority: 'high', category: 'documents', isCompleted: false },
                { id: '4', item: 'Proof of financial means (bank statements)', priority: 'high', category: 'documents', isCompleted: false },
                { id: '5', item: 'Employment verification letter', priority: 'medium', category: 'documents', isCompleted: false },
                { id: '6', item: 'Travel itinerary / flight reservation', priority: 'medium', category: 'documents', isCompleted: false },
                { id: '7', item: 'Hotel booking confirmation', priority: 'medium', category: 'documents', isCompleted: false },
                { id: '8', item: 'Travel insurance policy', priority: 'medium', category: 'documents', isCompleted: false },
                { id: '9', item: 'Visa application fee payment', priority: 'high', category: 'fees', isCompleted: false },
                { id: '10', item: 'Biometric appointment (if required)', priority: 'medium', category: 'interview', isCompleted: false },
                { id: '11', item: 'Medical examination certificate', priority: 'low', category: 'medical', isCompleted: false },
                { id: '12', item: 'Police clearance certificate', priority: 'medium', category: 'documents', isCompleted: false },
            ],
        }
    },

    chatResponse: async (message: string): Promise<string> => {
        await new Promise(resolve => setTimeout(resolve, 1000))

        const lowerMessage = message.toLowerCase()

        if (lowerMessage.includes('canada') && lowerMessage.includes('work')) {
            return `For a **Canadian Work Visa**, you'll need:\n\n**Primary Documents:**\n• Valid passport\n• Job offer from Canadian employer\n• Labour Market Impact Assessment (LMIA)\n• Proof of qualifications\n\n**Processing Time:** 4-12 weeks\n**Cost:** CAD $155 + biometrics CAD $85\n\nWould you like me to generate a detailed checklist?`
        }

        if (lowerMessage.includes('document') || lowerMessage.includes('upload')) {
            return `You can upload documents using our **Document Upload** feature. We support:\n\n• Passports\n• Diplomas & Certificates\n• Bank Statements\n• Employment Letters\n• Photos\n\nOur AI will automatically extract key information from your documents.`
        }

        return `I'm here to help with your visa application! You can:\n\n1. **Upload documents** - I'll extract key information\n2. **Get requirements** - Tell me your destination country\n3. **Fill forms** - I'll pre-populate with your data\n\nWhat would you like to do?`
    },
}
