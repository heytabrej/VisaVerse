import { useState, useCallback } from 'react'
import {
    Upload as UploadIcon,
    FileText,
    CheckCircle2,
    AlertCircle,
    X,
    Loader2,
    Sparkles
} from 'lucide-react'
import { Button, Card, Badge, Progress } from '../components/ui'
import { useStore } from '../store'
import { mockService } from '../services/api'
import { cn, generateId, isValidFileType, getDocumentTypeFromFile } from '../lib/utils'
import type { DocumentData } from '../types'

export default function Upload() {
    const { documents, addDocument, updateDocument } = useStore()
    const [isDragging, setIsDragging] = useState(false)
    const [_processingId, setProcessingId] = useState<string | null>(null)
    const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null)

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const files = Array.from(e.dataTransfer.files)
        files.forEach(processFile)
    }, [])

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || [])
        files.forEach(processFile)
        e.target.value = ''
    }

    const processFile = async (file: File) => {
        if (!isValidFileType(file)) {
            alert('Please upload a valid image (JPEG, PNG, WebP) or PDF file.')
            return
        }

        const docId = generateId()
        const newDoc: DocumentData = {
            id: docId,
            type: getDocumentTypeFromFile(file.name) as DocumentData['type'],
            fileName: file.name,
            fileUrl: URL.createObjectURL(file),
            uploadedAt: new Date().toISOString(),
            status: 'pending',
        }

        addDocument(newDoc)

        // Start processing
        setProcessingId(docId)
        updateDocument(docId, { status: 'processing' })

        try {
            // Use mock service for demo
            const extractedData = await mockService.processDocument(file)
            updateDocument(docId, {
                status: 'completed',
                extractedData,
                type: extractedData.documentType as DocumentData['type']
            })
        } catch (error) {
            updateDocument(docId, {
                status: 'failed',
                error: 'Processing failed. Please try again.'
            })
        } finally {
            setProcessingId(null)
        }
    }

    const getStatusBadge = (status: DocumentData['status']) => {
        switch (status) {
            case 'pending':
                return <Badge variant="default">Pending</Badge>
            case 'processing':
                return <Badge variant="primary">Processing...</Badge>
            case 'completed':
                return <Badge variant="success">Completed</Badge>
            case 'failed':
                return <Badge variant="danger">Failed</Badge>
        }
    }

    const getDocumentIcon = (type: DocumentData['type']) => {
        switch (type) {
            case 'passport':
                return '🛂'
            case 'diploma':
                return '🎓'
            case 'bank_statement':
                return '🏦'
            case 'employment_letter':
                return '💼'
            case 'photo':
                return '📷'
            default:
                return '📄'
        }
    }

    return (
        <div className="section">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary-500/10 border border-primary-500/20">
                            <Sparkles className="w-4 h-4 text-primary-400" />
                            <span className="text-sm font-medium text-primary-400">AI Document Processing</span>
                        </div>
                        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                            Upload Your Documents
                        </h1>
                        <p className="text-dark-400 max-w-xl mx-auto">
                            Upload passports, diplomas, bank statements, and more. Our AI will extract key information automatically.
                        </p>
                    </div>

                    {/* Upload Zone */}
                    <Card
                        variant="default"
                        padding="none"
                        className={cn(
                            'mb-8 transition-all duration-300',
                            isDragging && 'border-primary-500 shadow-glow'
                        )}
                    >
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={cn(
                                'p-12 text-center cursor-pointer transition-colors',
                                isDragging ? 'bg-primary-500/10' : 'hover:bg-dark-800/30'
                            )}
                            onClick={() => document.getElementById('file-input')?.click()}
                        >
                            <input
                                id="file-input"
                                type="file"
                                accept="image/jpeg,image/png,image/webp,application/pdf"
                                multiple
                                onChange={handleFileSelect}
                                className="hidden"
                            />

                            <div className={cn(
                                'w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-all duration-300',
                                isDragging
                                    ? 'bg-primary-500/20 scale-110'
                                    : 'bg-dark-800/50'
                            )}>
                                <UploadIcon className={cn(
                                    'w-10 h-10 transition-colors',
                                    isDragging ? 'text-primary-400' : 'text-dark-500'
                                )} />
                            </div>

                            <h3 className="font-semibold text-lg mb-2 text-dark-100">
                                {isDragging ? 'Drop your files here' : 'Drag & drop files here'}
                            </h3>
                            <p className="text-dark-500 mb-4">
                                or click to browse your computer
                            </p>
                            <p className="text-sm text-dark-600">
                                Supports: JPEG, PNG, WebP, PDF (Max 10MB)
                            </p>
                        </div>
                    </Card>

                    {/* Document List */}
                    {documents.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="font-display text-xl font-semibold mb-4">
                                Uploaded Documents ({documents.length})
                            </h2>

                            {documents.map((doc) => (
                                <Card
                                    key={doc.id}
                                    variant="hover"
                                    padding="md"
                                    className="cursor-pointer"
                                    onClick={() => setSelectedDoc(doc)}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-dark-800 flex items-center justify-center text-2xl flex-shrink-0">
                                            {getDocumentIcon(doc.type)}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-medium text-dark-100 truncate">
                                                    {doc.fileName}
                                                </h3>
                                                {getStatusBadge(doc.status)}
                                            </div>
                                            <p className="text-sm text-dark-500 capitalize">
                                                {doc.type.replace('_', ' ')}
                                            </p>
                                        </div>

                                        {doc.status === 'processing' && (
                                            <Loader2 className="w-5 h-5 text-primary-400 animate-spin" />
                                        )}
                                        {doc.status === 'completed' && (
                                            <CheckCircle2 className="w-5 h-5 text-accent-400" />
                                        )}
                                        {doc.status === 'failed' && (
                                            <AlertCircle className="w-5 h-5 text-red-400" />
                                        )}
                                    </div>

                                    {doc.status === 'processing' && (
                                        <div className="mt-4">
                                            <Progress value={60} size="sm" />
                                            <p className="text-xs text-dark-500 mt-2">
                                                Analyzing document with AI...
                                            </p>
                                        </div>
                                    )}

                                    {doc.status === 'completed' && doc.extractedData && (
                                        <div className="mt-4 pt-4 border-t border-dark-800">
                                            <div className="grid grid-cols-2 gap-3 text-sm">
                                                {doc.extractedData.fullName && (
                                                    <div>
                                                        <span className="text-dark-500">Name:</span>
                                                        <span className="ml-2 text-dark-200">{doc.extractedData.fullName}</span>
                                                    </div>
                                                )}
                                                {doc.extractedData.documentNumber && (
                                                    <div>
                                                        <span className="text-dark-500">Document #:</span>
                                                        <span className="ml-2 text-dark-200">{doc.extractedData.documentNumber}</span>
                                                    </div>
                                                )}
                                                {doc.extractedData.expiryDate && (
                                                    <div>
                                                        <span className="text-dark-500">Expiry:</span>
                                                        <span className="ml-2 text-dark-200">{doc.extractedData.expiryDate}</span>
                                                    </div>
                                                )}
                                                {doc.extractedData.nationality && (
                                                    <div>
                                                        <span className="text-dark-500">Nationality:</span>
                                                        <span className="ml-2 text-dark-200">{doc.extractedData.nationality}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2 mt-3">
                                                <span className="text-xs text-dark-500">Confidence:</span>
                                                <div className="flex-1 h-1.5 bg-dark-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-accent-500 rounded-full"
                                                        style={{ width: `${(doc.extractedData.confidence || 0) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-accent-400">
                                                    {Math.round((doc.extractedData.confidence || 0) * 100)}%
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {documents.length === 0 && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 rounded-2xl bg-dark-800/50 mx-auto mb-4 flex items-center justify-center">
                                <FileText className="w-8 h-8 text-dark-500" />
                            </div>
                            <h3 className="font-medium text-dark-300 mb-2">No documents yet</h3>
                            <p className="text-sm text-dark-500">
                                Upload your first document to get started
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Document Detail Modal */}
            {selectedDoc && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-sm"
                    onClick={() => setSelectedDoc(null)}
                >
                    <Card
                        variant="default"
                        padding="lg"
                        className="w-full max-w-lg animate-scale-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display text-xl font-semibold">Document Details</h2>
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="p-2 hover:bg-dark-800 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-dark-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-dark-800/50 rounded-xl">
                                <div className="text-4xl">{getDocumentIcon(selectedDoc.type)}</div>
                                <div>
                                    <h3 className="font-medium text-dark-100">{selectedDoc.fileName}</h3>
                                    <p className="text-sm text-dark-500 capitalize">{selectedDoc.type.replace('_', ' ')}</p>
                                </div>
                            </div>

                            {selectedDoc.extractedData && (
                                <div className="space-y-3">
                                    <h4 className="font-medium text-dark-300">Extracted Information</h4>
                                    {Object.entries(selectedDoc.extractedData)
                                        .filter(([key]) => !['confidence', 'additionalInfo', 'documentType'].includes(key))
                                        .map(([key, value]) => (
                                            <div key={key} className="flex justify-between py-2 border-b border-dark-800">
                                                <span className="text-dark-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                <span className="text-dark-200">{String(value)}</span>
                                            </div>
                                        ))
                                    }
                                </div>
                            )}

                            <div className="flex gap-3 pt-4">
                                <Button variant="secondary" className="flex-1" onClick={() => setSelectedDoc(null)}>
                                    Close
                                </Button>
                                <Button className="flex-1">
                                    Use for Form
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    )
}
