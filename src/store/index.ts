import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
    DocumentData,
    UserProgress,
    VisaChecklistResponse,
    ChatMessage,
    UserProfile,
    Language
} from '../types'

interface AppState {
    // Documents
    documents: DocumentData[]
    addDocument: (doc: DocumentData) => void
    updateDocument: (id: string, data: Partial<DocumentData>) => void
    removeDocument: (id: string) => void

    // Requirements
    currentChecklist: VisaChecklistResponse | null
    setChecklist: (checklist: VisaChecklistResponse) => void
    toggleRequirement: (id: string) => void

    // Chat
    chatMessages: ChatMessage[]
    addChatMessage: (message: ChatMessage) => void
    clearChat: () => void

    // User profile
    userProfile: UserProfile | null
    setUserProfile: (profile: UserProfile) => void

    // Progress
    progress: UserProgress
    updateProgress: (data: Partial<UserProgress>) => void

    // Settings
    language: Language
    setLanguage: (lang: Language) => void

    // UI state
    isProcessing: boolean
    setIsProcessing: (processing: boolean) => void
}

const initialProgress: UserProgress = {
    documentsUploaded: 0,
    documentsProcessed: 0,
    requirementsCompleted: 0,
    totalRequirements: 0,
    formsStarted: 0,
    formsCompleted: 0,
    overallProgress: 0,
    lastActivity: new Date().toISOString(),
}

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            // Documents
            documents: [],
            addDocument: (doc) =>
                set((state) => ({
                    documents: [...state.documents, doc],
                    progress: {
                        ...state.progress,
                        documentsUploaded: state.progress.documentsUploaded + 1,
                        lastActivity: new Date().toISOString(),
                    }
                })),
            updateDocument: (id, data) =>
                set((state) => ({
                    documents: state.documents.map((doc) =>
                        doc.id === id ? { ...doc, ...data } : doc
                    ),
                    progress: data.status === 'completed'
                        ? {
                            ...state.progress,
                            documentsProcessed: state.progress.documentsProcessed + 1,
                            lastActivity: new Date().toISOString(),
                        }
                        : state.progress,
                })),
            removeDocument: (id) =>
                set((state) => ({
                    documents: state.documents.filter((doc) => doc.id !== id),
                })),

            // Requirements
            currentChecklist: null,
            setChecklist: (checklist) =>
                set((state) => ({
                    currentChecklist: checklist,
                    progress: {
                        ...state.progress,
                        totalRequirements: checklist.checklist.length,
                        requirementsCompleted: checklist.checklist.filter(r => r.isCompleted).length,
                        lastActivity: new Date().toISOString(),
                    }
                })),
            toggleRequirement: (id) =>
                set((state) => {
                    if (!state.currentChecklist) return state
                    const updatedChecklist = state.currentChecklist.checklist.map((req) =>
                        req.id === id ? { ...req, isCompleted: !req.isCompleted } : req
                    )
                    const completed = updatedChecklist.filter(r => r.isCompleted).length
                    return {
                        currentChecklist: {
                            ...state.currentChecklist,
                            checklist: updatedChecklist,
                        },
                        progress: {
                            ...state.progress,
                            requirementsCompleted: completed,
                            overallProgress: Math.round((completed / updatedChecklist.length) * 100),
                            lastActivity: new Date().toISOString(),
                        }
                    }
                }),

            // Chat
            chatMessages: [],
            addChatMessage: (message) =>
                set((state) => ({
                    chatMessages: [...state.chatMessages, message],
                })),
            clearChat: () => set({ chatMessages: [] }),

            // User profile
            userProfile: null,
            setUserProfile: (profile) => set({ userProfile: profile }),

            // Progress
            progress: initialProgress,
            updateProgress: (data) =>
                set((state) => ({
                    progress: { ...state.progress, ...data, lastActivity: new Date().toISOString() },
                })),

            // Settings
            language: 'en',
            setLanguage: (lang) => set({ language: lang }),

            // UI state
            isProcessing: false,
            setIsProcessing: (processing) => set({ isProcessing: processing }),
        }),
        {
            name: 'docflow-storage',
            partialize: (state) => ({
                documents: state.documents,
                currentChecklist: state.currentChecklist,
                chatMessages: state.chatMessages,
                userProfile: state.userProfile,
                progress: state.progress,
                language: state.language,
            }),
        }
    )
)
