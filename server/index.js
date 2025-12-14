import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import multer from 'multer'
import { v4 as uuidv4 } from 'uuid'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4()
    const ext = path.extname(file.originalname)
    cb(null, `${uniqueId}${ext}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, WebP, and PDF are allowed.'))
    }
  }
})

// In-memory storage for demo (replace with database in production)
const documents = new Map()
const requirements = new Map()
const userProgress = {
  documentsUploaded: 0,
  documentsProcessed: 0,
  requirementsCompleted: 0,
  totalRequirements: 0,
  formsStarted: 0,
  formsCompleted: 0,
  overallProgress: 0,
  lastActivity: new Date().toISOString()
}

// ===== ROUTES =====

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ===== DOCUMENT ROUTES =====

// Upload document
app.post('/api/documents/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    const docId = uuidv4()
    const document = {
      id: docId,
      fileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      size: req.file.size,
      uploadedAt: new Date().toISOString(),
      status: 'pending'
    }

    documents.set(docId, document)
    userProgress.documentsUploaded++
    userProgress.lastActivity = new Date().toISOString()

    res.json({
      success: true,
      data: {
        id: docId,
        url: `http://localhost:${PORT}${document.fileUrl}`
      }
    })
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({ error: 'Upload failed' })
  }
})

// Process document with AI (mock implementation)
app.post('/api/documents/process', async (req, res) => {
  try {
    const { documentId } = req.body

    if (!documentId) {
      return res.status(400).json({ error: 'Document ID required' })
    }

    const document = documents.get(documentId)
    if (!document) {
      return res.status(404).json({ error: 'Document not found' })
    }

    // Update status to processing
    document.status = 'processing'

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock extracted data (in production, call Claude Vision API)
    const extractedData = {
      documentType: 'passport',
      fullName: 'John Michael Smith',
      documentNumber: 'AB1234567',
      issueDate: '2020-03-15',
      expiryDate: '2030-03-14',
      issuingCountry: 'United States',
      nationality: 'American',
      dateOfBirth: '1990-05-20',
      gender: 'Male',
      confidence: 0.95,
      additionalInfo: {
        placeOfBirth: 'New York, USA'
      }
    }

    document.status = 'completed'
    document.extractedData = extractedData
    userProgress.documentsProcessed++
    userProgress.lastActivity = new Date().toISOString()

    res.json({
      success: true,
      data: extractedData
    })
  } catch (error) {
    console.error('Process error:', error)
    res.status(500).json({ error: 'Processing failed' })
  }
})

// Get all documents
app.get('/api/documents', (req, res) => {
  const docs = Array.from(documents.values())
  res.json({ success: true, data: docs })
})

// Delete document
app.delete('/api/documents/:id', (req, res) => {
  const { id } = req.params
  
  if (documents.has(id)) {
    documents.delete(id)
    res.json({ success: true })
  } else {
    res.status(404).json({ error: 'Document not found' })
  }
})

// ===== REQUIREMENTS ROUTES =====

// Generate requirements
app.post('/api/requirements/generate', async (req, res) => {
  try {
    const { origin, destination, visaType, profile } = req.body

    if (!origin || !destination || !visaType) {
      return res.status(400).json({ error: 'Origin, destination, and visa type required' })
    }

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Mock requirements (in production, call GPT-4 API)
    const checklist = {
      origin,
      destination,
      visaType,
      estimatedTimeline: '4-8 weeks',
      estimatedCost: '$190 - $350',
      processingTime: '15-30 business days',
      successRate: '87%',
      notes: `Requirements for ${visaType} visa to ${destination} from ${origin}. Processing times may vary based on application volume.`,
      checklist: [
        { id: '1', item: 'Valid passport (at least 6 months validity)', priority: 'high', category: 'documents', description: 'Your passport must be valid for at least 6 months beyond your intended stay', isCompleted: false },
        { id: '2', item: 'Completed visa application form', priority: 'high', category: 'forms', isCompleted: false },
        { id: '3', item: 'Two recent passport-size photographs', priority: 'high', category: 'documents', isCompleted: false },
        { id: '4', item: 'Proof of financial means (bank statements)', priority: 'high', category: 'documents', isCompleted: false },
        { id: '5', item: 'Employment verification letter', priority: 'medium', category: 'documents', isCompleted: false },
        { id: '6', item: 'Travel itinerary / flight reservation', priority: 'medium', category: 'documents', isCompleted: false },
        { id: '7', item: 'Hotel booking confirmation', priority: 'medium', category: 'documents', isCompleted: false },
        { id: '8', item: 'Travel insurance policy', priority: 'medium', category: 'documents', isCompleted: false },
        { id: '9', item: 'Visa application fee payment ($160)', priority: 'high', category: 'fees', isCompleted: false },
        { id: '10', item: 'Biometric appointment', priority: 'medium', category: 'interview', isCompleted: false },
        { id: '11', item: 'Medical examination certificate', priority: 'low', category: 'medical', isCompleted: false },
        { id: '12', item: 'Police clearance certificate', priority: 'medium', category: 'documents', isCompleted: false },
      ]
    }

    // Cache the checklist
    const cacheKey = `${destination}_${visaType}`.toLowerCase()
    requirements.set(cacheKey, checklist)
    
    userProgress.totalRequirements = checklist.checklist.length
    userProgress.lastActivity = new Date().toISOString()

    res.json({ success: true, data: checklist })
  } catch (error) {
    console.error('Requirements error:', error)
    res.status(500).json({ error: 'Failed to generate requirements' })
  }
})

// Get cached requirements
app.get('/api/requirements/:country/:visaType', (req, res) => {
  const { country, visaType } = req.params
  const cacheKey = `${country}_${visaType}`.toLowerCase()
  
  const cached = requirements.get(cacheKey)
  if (cached) {
    res.json({ success: true, data: cached })
  } else {
    res.status(404).json({ error: 'Requirements not found. Please generate first.' })
  }
})

// ===== FORM ROUTES =====

// Validate form
app.post('/api/forms/validate', (req, res) => {
  try {
    const formData = req.body
    const errors = {}

    // Basic validation
    if (!formData.fullName || formData.fullName.length < 2) {
      errors.fullName = 'Full name is required'
    }
    if (!formData.passportNumber) {
      errors.passportNumber = 'Passport number is required'
    }
    if (!formData.email || !formData.email.includes('@')) {
      errors.email = 'Valid email is required'
    }

    const isValid = Object.keys(errors).length === 0

    res.json({
      success: true,
      data: { isValid, errors }
    })
  } catch (error) {
    console.error('Validation error:', error)
    res.status(500).json({ error: 'Validation failed' })
  }
})

// Get form template
app.get('/api/forms/template/:country/:visaType', (req, res) => {
  // Return a generic visa form template
  const template = {
    id: 'visa-form-general',
    name: 'Visa Application Form',
    country: req.params.country,
    visaType: req.params.visaType,
    sections: [
      {
        title: 'Personal Information',
        fields: ['fullName', 'dateOfBirth', 'nationality', 'gender']
      },
      {
        title: 'Passport Details',
        fields: ['passportNumber', 'passportIssueDate', 'passportExpiryDate']
      },
      {
        title: 'Contact Information',
        fields: ['email', 'phone', 'address']
      },
      {
        title: 'Travel Details',
        fields: ['purposeOfVisit', 'intendedDuration', 'arrivalDate']
      }
    ]
  }
  
  res.json({ success: true, data: template })
})

// ===== PROGRESS ROUTES =====

// Get progress
app.get('/api/progress', (req, res) => {
  res.json({ success: true, data: userProgress })
})

// Update progress
app.put('/api/progress', (req, res) => {
  const updates = req.body
  Object.assign(userProgress, updates, { lastActivity: new Date().toISOString() })
  res.json({ success: true, data: userProgress })
})

// ===== CHAT ROUTE =====

app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const lowerMessage = message.toLowerCase()
    let response

    if (lowerMessage.includes('canada') && lowerMessage.includes('work')) {
      response = `For a **Canadian Work Visa**, you'll need:\n\n**Primary Documents:**\n• Valid passport\n• Job offer from Canadian employer\n• Labour Market Impact Assessment (LMIA)\n• Proof of qualifications\n\n**Processing Time:** 4-12 weeks\n**Cost:** CAD $155 + biometrics CAD $85\n\nWould you like me to generate a detailed checklist?`
    } else if (lowerMessage.includes('document') || lowerMessage.includes('upload')) {
      response = `You can upload documents using our **Document Upload** feature. We support:\n\n• Passports\n• Diplomas & Certificates\n• Bank Statements\n• Employment Letters\n• Photos\n\nOur AI will automatically extract key information from your documents.`
    } else {
      response = `I'm here to help with your visa application! You can:\n\n1. **Upload documents** - I'll extract key information\n2. **Get requirements** - Tell me your destination country\n3. **Fill forms** - I'll pre-populate with your data\n\nWhat would you like to do?`
    }

    res.json({ success: true, data: { response } })
  } catch (error) {
    console.error('Chat error:', error)
    res.status(500).json({ error: 'Chat failed' })
  }
})

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error)
  res.status(500).json({ error: error.message || 'Internal server error' })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 DocFlow API server running on http://localhost:${PORT}`)
  console.log(`📁 Uploads directory: ${uploadsDir}`)
})
