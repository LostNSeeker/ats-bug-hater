# Advanced CV Processor with OCR

A sophisticated CV/Resume processing system that uses advanced OCR (Optical Character Recognition) to extract information from various document formats and generate professionally formatted resumes.

## 🚀 Features

### Advanced OCR Capabilities
- **Multi-format Support**: PDF, DOC, DOCX, and TXT files
- **Smart Text Extraction**: Enhanced OCR with artifact cleaning
- **Table Detection**: Automatic extraction of structured data
- **Document Structure Analysis**: Intelligent section detection
- **Contact Information Extraction**: Automated parsing of emails, phones, names, and locations

### Professional CV Formatting
- **Multiple Design Templates**: Modern Sidebar, Indian Theme, and Minimalist designs
- **Customizable Letterheads**: Professional branding options
- **Dynamic Section Ordering**: Intelligent content organization
- **Cultural Fit Assessment**: AI-powered professional evaluation
- **LinkedIn-style Questions**: Generated interview responses

### Privacy & Security
- **Automatic Data Anonymization**: Personal information removal
- **Secure Processing**: No data storage on servers
- **GDPR Compliant**: Privacy-focused processing
- **End-to-end Encryption**: Secure file handling

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **OCR Processing**: pdf-parse, mammoth.js
- **AI Integration**: OpenAI GPT-4
- **Database**: SQLite (development), PostgreSQL (production)
- **File Processing**: Multer, Formidable

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cv-processor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   DATABASE_URL="file:./dev.db"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

## 🔧 Usage

### Upload CV
1. Navigate to the upload section
2. Drag and drop or select a CV file (PDF, DOC, DOCX, TXT)
3. The system will automatically process the document using advanced OCR
4. View the extracted information and formatted CV

### View Formatted CV
- Choose from three professional design templates
- Toggle letterhead display
- Print or download as PDF
- Customize section ordering

### Manage Letterheads
- Create and manage company letterheads
- Upload company logos
- Set contact information and addresses

## 🏗️ Architecture

### File Processing Pipeline
```
Upload → Validation → OCR Extraction → AI Analysis → Data Structuring → Formatting → Output
```

### OCR Enhancement Features
- **Text Cleaning**: Removes OCR artifacts and formatting issues
- **Table Extraction**: Detects and preserves structured data
- **Contact Parsing**: Intelligent extraction of personal information
- **Section Detection**: Automatic identification of CV sections

### AI Processing
- **Data Extraction**: Structured information parsing
- **Content Analysis**: Professional summary generation
- **Quality Assessment**: CV evaluation and suggestions
- **Privacy Protection**: Personal data removal

## 📁 Project Structure

```
cv-processor/
├── app/
│   ├── api/
│   │   ├── upload-cv/          # CV upload and processing
│   │   ├── letterheads/        # Letterhead management
│   │   └── processed-cvs/      # Processed CV retrieval
│   ├── layout.tsx
│   └── page.tsx               # Main application page
├── components/
│   ├── CVUploader.tsx         # File upload component
│   ├── FormattedCV.tsx        # CV formatting and display
│   ├── OriginalCVViewer.tsx   # Original document viewer
│   └── LetterheadManager.tsx  # Letterhead management
├── lib/
│   ├── db.ts                  # Database configuration
│   ├── fileProcessor.ts       # OCR and file processing
│   ├── openai.ts             # AI integration
│   └── types.ts              # TypeScript definitions
└── prisma/
    └── schema.prisma         # Database schema
```

## 🔍 OCR Processing Details

### Supported File Types
- **PDF**: Enhanced parsing with table detection
- **DOC/DOCX**: Full text extraction with formatting preservation
- **TXT**: Plain text processing with structure analysis

### OCR Enhancement Features
- **Artifact Cleaning**: Fixes common OCR mistakes (I/|, O/0, l/1)
- **Whitespace Normalization**: Consistent spacing and formatting
- **Bullet Point Standardization**: Unified list formatting
- **Page Number Removal**: Clean content extraction
- **Table Structure Preservation**: Maintains data organization

### Document Structure Analysis
- **Contact Information Detection**: Email, phone, name, location
- **Section Identification**: Experience, education, skills
- **Content Confidence Scoring**: Quality assessment
- **Professional Content Preservation**: Maintains relevant information

## 🤖 AI Integration

### OpenAI GPT-4 Features
- **Intelligent Data Extraction**: Context-aware information parsing
- **Professional Summary Generation**: AI-crafted summaries
- **LinkedIn Question Generation**: Interview-style responses
- **Cultural Fit Assessment**: Professional evaluation scoring
- **Quality Analysis**: CV improvement suggestions

### Prompt Engineering
- **Structured Extraction**: Consistent data formatting
- **Context Awareness**: Document type recognition
- **Fallback Handling**: Robust error recovery
- **Privacy Compliance**: Secure data processing

## 🔒 Privacy & Security

### Data Protection
- **No Server Storage**: Files processed in memory
- **Automatic Anonymization**: Personal data removal
- **Secure Processing**: Encrypted file handling
- **GDPR Compliance**: Privacy-focused design

### Personal Information Removal
- **Names**: Replaced with [CANDIDATE NAME]
- **Emails**: Replaced with [EMAIL]
- **Phones**: Replaced with [PHONE]
- **Addresses**: Replaced with [ADDRESS]
- **Websites**: Replaced with [WEBSITE]

## 🎨 Design Templates

### Modern Sidebar
- Professional dark sidebar with contact information
- Clean content area with structured sections
- Gradient accents and modern typography

### Indian Theme
- Orange and green color scheme
- Traditional design elements
- Professional layout with cultural elements

### Minimalist
- Clean, simple design
- Focus on content readability
- Professional typography and spacing

## 📊 Performance Optimization

### Processing Optimization
- **Streaming Uploads**: Large file handling
- **Parallel Processing**: Concurrent OCR and AI analysis
- **Caching**: Repeated processing optimization
- **Error Recovery**: Robust failure handling

### Frontend Optimization
- **Lazy Loading**: Component-based loading
- **Image Optimization**: Efficient asset handling
- **Responsive Design**: Mobile-friendly interface
- **Progressive Enhancement**: Graceful degradation

## 🚀 Deployment

### Production Setup
1. **Environment Configuration**
   ```bash
   DATABASE_URL="postgresql://..."
   OPENAI_API_KEY="your_production_key"
   NODE_ENV="production"
   ```

2. **Database Migration**
   ```bash
   npx prisma migrate deploy
   ```

3. **Build and Deploy**
   ```bash
   npm run build
   npm start
   ```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the troubleshooting guide

## 🔮 Future Enhancements

- **Multi-language Support**: International CV processing
- **Advanced Analytics**: CV performance metrics
- **Integration APIs**: Third-party service connections
- **Mobile App**: Native mobile application
- **Batch Processing**: Multiple CV processing
- **Advanced Templates**: More design options
- **Real-time Collaboration**: Team editing features
