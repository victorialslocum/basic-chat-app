# ChatApp Frontend - Next.js Template

A modern, responsive frontend for the intelligent chat application built with Next.js 15.4.4, React 19.1.0, and TypeScript. This template is designed to be easily customized for your own dataset while maintaining all core chat and search functionality.

**🎯 This frontend template works seamlessly with any dataset - just customize the data display components to match your schema.**

## 🚀 Core Features (No Changes Needed)

### 💬 Chat Interface
- **Real-time Chat**: Modern, responsive chat interface with instant message updates
- **Chat Management**: Create, manage, and organize multiple chat conversations
- **Message History**: Persistent chat history with pagination
- **AI Integration**: Seamless integration with OpenAI-powered responses

### 🔍 Search Interface
- **Semantic Search**: Natural language search across your data
- **Advanced Filtering**: Browse data with pagination and filtering
- **Search Results**: Clean, organized display of search results
- **Object Details**: Detailed view pages for individual data objects

### 📁 File Management
- **File Upload**: Drag-and-drop file upload interface
- **Upload Progress**: Real-time upload progress tracking
- **File Management**: View, manage, and delete uploaded files
- **File Integration**: Uploaded files automatically become part of chat context

## 🔧 Customization Guide

This frontend is currently configured for a **Financial Contracts** dataset. To adapt it for your own data, you'll need to modify the following components:

### 📋 Required Changes for Your Dataset

#### 1. **Type Definitions** (`app/lib/types.ts`)

**Current Financial Types:**
```typescript
export interface SearchResult {
  id: string;
  doc_id: string;
  contract_type: string;
  contract_text: string;
  author: string;
  date: string;
  contract_length: number;
}
```

**What to Change:**
- Update interface properties to match your data fields
- Modify property types as needed
- Ensure consistency with backend schema

#### 2. **Search Result Display** (`app/components/search/SearchResultCard.tsx`)

**Current Financial Display:**
```typescript
// Current financial-specific display logic
const getTypeLabel = (type: string) => {
  return type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ');
};

// Current property access
{result.contract_type}
{result.contract_text}
{result.author}
{result.doc_id}
```

**What to Change:**
- Update property references to match your schema
- Modify display labels and formatting
- Adjust UI layout for your data structure
- Update icons and visual elements

#### 3. **Object Detail Page** (`app/object/[id]/page.tsx`)

**Current Financial Display:**
```typescript
// Current financial-specific display
<h1 className="text-2xl font-bold text-foreground mb-2">
  {object.contract_type ? `Contract: ${object.contract_type}` : 'Document'}
</h1>

// Current property display
{object.contract_type && (
  <div>
    <h3 className="text-sm font-medium text-muted-foreground mb-2">Contract Type</h3>
    <p className="text-foreground">{object.contract_type}</p>
  </div>
)}
```

**What to Change:**
- Update property references to match your schema
- Modify display labels and formatting
- Adjust UI layout for your data structure
- Customize data display format (dates, numbers, etc.)

### 🎨 UI Customization Points

#### **Labels and Text**
- Update page titles, headings, and descriptions
- Modify button text and placeholder text
- Change navigation labels

#### **Icons and Visual Elements**
- Update icons in `SearchResultCard.tsx` and `[id]/page.tsx`
- Modify color schemes for different data types
- Adjust visual hierarchy for your data

#### **Data Display Format**
- Customize date formatting
- Modify how your data fields are displayed
- Adjust text truncation and layout

## 🚀 Quick Customization Steps

### Step 1: Define Your Data Schema
1. Identify your dataset's key fields
2. Determine data types (text, number, date, etc.)
3. Plan how you want to display the data

### Step 2: Update Type Definitions
1. Modify `app/lib/types.ts` with your interface
2. Ensure consistency with backend schema
3. Update any related type definitions

### Step 3: Customize Display Components
1. Update `app/components/search/SearchResultCard.tsx` display logic
2. Customize `app/object/[id]/page.tsx` detail view
3. Adjust UI/UX for your data structure

### Step 4: Test and Refine
1. Test search functionality with your data
2. Verify chat context integration
3. Adjust UI/UX as needed

## 🛠️ Tech Stack

- **Next.js 15.4.4** - React framework with App Router
- **React 19.1.0** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind
- **React Icons** - Icon library

## 📋 Prerequisites

Before running this frontend, ensure you have:

- **Node.js 18+** and **npm**
- **Backend API** running (see backend README)
- **Weaviate Cloud Database** account
- **OpenAI API** key

## 🚀 Quick Start

### 1. Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Environment Configuration

Create a `.env.local` file in the frontend directory:

```bash
# Frontend .env.local file
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Customize for Your Dataset

**Before starting the application, customize the components listed above for your specific dataset.**

### 4. Access the Application

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🏗️ Project Structure

```
frontend/
├── app/                    # App Router pages
│   ├── chat/              # ✅ Core chat interface (no changes needed)
│   ├── search/            # ✅ Core search interface (no changes needed)
│   ├── upload/            # ✅ Core upload interface (no changes needed)
│   ├── object/[id]/       # ⚠️ CUSTOMIZE: Object detail display
│   └── components/        # Reusable components
│       ├── search/
│       │   └── SearchResultCard.tsx # ⚠️ CUSTOMIZE: Search result display
│       └── ui/            # ✅ Reusable UI components (no changes needed)
├── lib/
│   ├── api.ts             # ✅ API client functions (no changes needed)
│   └── types.ts           # ⚠️ CUSTOMIZE: TypeScript type definitions
└── package.json           # Node.js dependencies
```

**Legend:**
- ✅ **No changes needed** - Core functionality that works with any dataset
- ⚠️ **Customize required** - Components specific to your dataset

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Styling

This project uses:
- **Tailwind CSS** for utility-first styling
- **DaisyUI** for pre-built components
- **CSS Modules** for component-specific styles
- **Responsive design** that works on all devices

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Set environment variables
3. Deploy automatically on push

### Manual Deployment
1. Build the application: `npm run build`
2. Start the production server: `npm start`
3. Or deploy to any static hosting service

## 🐛 Troubleshooting

### Common Issues

**Frontend Issues:**
- Clear browser cache
- Check console for JavaScript errors
- Verify API endpoint URLs in `lib/api.ts`

**Customization Issues:**
- Verify schema consistency between frontend and backend
- Check that all property names match exactly
- Ensure data types are compatible

**Build Issues:**
- Check Node.js version (requires 18+)
- Clear node_modules and reinstall
- Verify all dependencies are installed

### Development Tips

- Use the browser's developer tools for debugging
- Check the Network tab for API calls
- Use React Developer Tools for component debugging
- The page auto-updates as you edit files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS**
