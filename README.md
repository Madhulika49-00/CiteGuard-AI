# 🔍 CiteGuard AI
### AI-Powered Research Claim Verification Using Retrieval-Augmented Generation (RAG)

<p align="center">
  <strong>Verify research claims. Find supporting evidence. Reduce misrepresentation.</strong>
</p>

## 📌 Overview

**CiteGuard AI** is an AI-powered research verification application that analyzes claims against the content of uploaded research papers using Retrieval-Augmented Generation (RAG).

It helps researchers and students identify whether a statement accurately represents the information available in a research paper by retrieving relevant evidence and comparing it with the submitted claim.

The application classifies claims into four categories:

- ✅ **Supported** – The research paper provides evidence supporting the claim.
- ⚠️ **Exaggerated** – The claim goes beyond what the available evidence establishes.
- ❌ **Contradicted** – The available evidence conflicts with the claim.
- 🔍 **Insufficient Evidence** – The uploaded research paper does not provide enough information to verify the claim.

## 🎯 Problem Statement

Research papers contain valuable scientific findings, but their results can sometimes be misinterpreted, exaggerated, or incorrectly represented.

Manually checking every claim against lengthy research documents is time-consuming.

CiteGuard AI addresses this challenge by using AI and semantic retrieval to compare submitted claims with relevant sections of uploaded research papers.

## ✨ Key Features

- 📄 **PDF Upload:** Upload research papers for analysis.
- 🧠 **RAG-Based Verification:** Retrieve relevant document sections using semantic search.
- 🔎 **Claim Analysis:** Compare user-submitted claims against retrieved evidence.
- 📊 **Four Verification Labels:** Classify claims into Supported, Exaggerated, Contradicted, or Insufficient Evidence.
- 📚 **Evidence Retrieval:** Display relevant passages from research documents.
- 🕘 **Verification History:** Keep track of previous verification activities.
- 🎨 **Dark and Light Mode:** Switch between visual themes.
- 📈 **Dashboard:** Access the application's main features and verification information.

## ⚙️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Python | Backend programming |
| FastAPI | Backend API framework |
| LangChain | RAG pipeline and LLM integration |
| ChromaDB | Vector database |
| Sentence Transformers | Text embeddings |
| PyMuPDF | PDF document processing |
| OpenRouter | Access to language models |
| CSS | User interface styling |

## 🏗️ System Architecture

CiteGuard AI follows a Retrieval-Augmented Generation (RAG) architecture.

```text
             USER
               |
               ▼
       React.js Frontend
               |
               ▼
        Python Backend
               |
               ▼
        PDF Processing
               |
               ▼
        Text Extraction
               |
               ▼
       Text Chunking
               |
               ▼
      Sentence Embeddings
               |
               ▼
          ChromaDB
        Vector Database
               |
               ▼
       Semantic Retrieval
               |
               ▼
       Relevant Evidence
               |
               ▼
       OpenRouter LLM
               |
               ▼
       Claim Verification
               |
               ▼
       Verification Result
               |
               ▼
        React Dashboard
```

## 🔄 How It Works

1. **Upload:** The user uploads a research paper in PDF format.
2. **Extract:** The application extracts text from the uploaded document.
3. **Chunk:** The extracted text is divided into smaller, manageable sections.
4. **Embed:** Text chunks are converted into vector embeddings.
5. **Store:** The embeddings are stored in ChromaDB.
6. **Retrieve:** When a claim is submitted, the system retrieves semantically relevant passages.
7. **Verify:** The retrieved evidence is passed to the language model through OpenRouter for analysis.
8. **Classify:** The claim receives one of the four verification labels.
9. **Display:** The application presents the verification result along with relevant evidence.

## 🚀 Getting Started

Follow these instructions to run CiteGuard AI locally.

### Prerequisites

Make sure you have installed:

- Python 3.10+
- Node.js and npm
- Git
- An OpenRouter API key

### 1. Clone the Repository

```bash
git clone https://github.com/Madhulika49-00/CiteGuard-AI.git
```

```bash
cd CiteGuard-AI
```

### 2. Configure the Backend

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the backend directory:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

Replace the placeholder with your actual API key.

**Important:** Never upload your `.env` file or expose your API key publicly.

### 3. Start the Backend

```bash
uvicorn backend:app --reload
```

### 4. Start the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local frontend URL displayed in your terminal.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `OPENROUTER_API_KEY` | API key used for language model access |

## 🛠️ Future Improvements

- Support multiple research papers simultaneously.
- Improve citation extraction and source attribution.
- Generate downloadable verification reports.
- Introduce more detailed confidence and evidence analysis.
- Support additional document formats.
- Improve verification accuracy through advanced retrieval and evaluation techniques.

## 🎓 Project Objective

The primary objective of CiteGuard AI is to make research verification more accessible, efficient, and evidence-oriented by combining Large Language Models with Retrieval-Augmented Generation.


## 📸 Screenshots

![Home Page](Screenshot%202026-12-31%20095229.png)
![Chat Answer](Screenshot%202026-12-31%20100320.png)


[GitHub](https://github.com/Madhulika49-00)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with curiosity, persistence, and a passion for AI innovation.** 🚀
