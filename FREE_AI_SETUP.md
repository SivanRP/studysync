# 🤖 FREE AI Setup Guide for StudySync

## 🎯 Multiple Free AI Options

### 1. **Cohere (RECOMMENDED - Best Free Option)**

**✅ Easy setup with great quality!**

- **Free tier**: 1000 requests/month
- **High quality**: Excellent conversational AI
- **Easy setup**: Just get API key

**Setup Steps:**
1. Go to https://cohere.ai/
2. Sign up for free account
3. Get API key from dashboard
4. Add to `.env.local`:
   ```bash
   COHERE_API_KEY="your-cohere-key-here"
   ```
5. Restart server: `npm run dev`

### 2. **Hugging Face (Already Integrated)**

**✅ Already working in your app!** No setup needed.

- **Free tier**: Unlimited requests
- **No API key required**: Works out of the box
- **Model**: GPT-2 (fallback)
- **Quality**: Good for basic responses

**How it works:**
- Your AI Study Buddy automatically uses Hugging Face
- If it fails, falls back to intelligent responses
- No configuration needed!

### 2. **OpenAI (Optional - Better Quality)**

**Setup Steps:**

1. **Get API Key:**
   - Go to https://platform.openai.com/api-keys
   - Create account (free $5 credit)
   - Generate API key

2. **Add to Environment:**
   ```bash
   # Add to .env.local
   OPENAI_API_KEY="your-openai-api-key-here"
   ```

3. **Restart Server:**
   ```bash
   npm run dev
   ```

**Benefits:**
- Higher quality responses
- Better understanding
- More natural conversations

### 3. **Anthropic Claude (Alternative)**

**Setup Steps:**

1. **Get API Key:**
   - Go to https://console.anthropic.com/
   - Create account
   - Generate API key

2. **Add to Environment:**
   ```bash
   # Add to .env.local
   ANTHROPIC_API_KEY="your-claude-api-key-here"
   ```

3. **Update API Route:**
   ```typescript
   // In src/app/api/ai/claude/route.ts
   const response = await fetch('https://api.anthropic.com/v1/messages', {
     method: 'POST',
     headers: {
       'x-api-key': process.env.ANTHROPIC_API_KEY,
       'Content-Type': 'application/json',
     },
     body: JSON.stringify({
       model: 'claude-3-haiku-20240307',
       max_tokens: 500,
       messages: [{ role: 'user', content: userMessage }]
     })
   });
   ```

### 4. **Google Gemini (Free Tier)**

**Setup Steps:**

1. **Get API Key:**
   - Go to https://makersuite.google.com/app/apikey
   - Create account
   - Generate API key

2. **Add to Environment:**
   ```bash
   # Add to .env.local
   GOOGLE_GEMINI_API_KEY="your-gemini-api-key-here"
   ```

### 5. **Local AI (Completely Free)**

**Option A: Ollama (Recommended)**
```bash
# Install Ollama
curl -fsSL https://ollama.ai/install.sh | sh

# Run a model
ollama run llama2

# Your app can connect to http://localhost:11434
```

**Option B: LM Studio**
- Download from https://lmstudio.ai/
- Install and run locally
- Connect your app to local API

## 🚀 Quick Start (Recommended)

**For immediate use:**
1. **No setup needed!** Hugging Face is already integrated
2. **Test it:** Ask the AI Study Buddy any question
3. **Upgrade later:** Add OpenAI key for better quality

**For better quality:**
1. Get OpenAI API key (free $5 credit)
2. Add to `.env.local`:
   ```bash
   OPENAI_API_KEY="your-key-here"
   ```
3. Restart server: `npm run dev`

## 🔧 Environment Variables

Create `.env.local` file:
```bash
# Free AI Options (choose one or more)
OPENAI_API_KEY="your-openai-key"
ANTHROPIC_API_KEY="your-claude-key"
GOOGLE_GEMINI_API_KEY="your-gemini-key"
HUGGINGFACE_API_KEY="your-hf-key" # Optional, works without

# App Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_ALLOW_DEMO="1"
```

## 🎯 Testing Your AI

1. **Go to:** http://localhost:3000
2. **Sign in:** `alice@example.com`
3. **Click:** AI Buddy tab
4. **Ask:** "how to overcome failure"
5. **See:** Real AI response!

## 💡 Pro Tips

- **Hugging Face**: Already working, no setup needed
- **OpenAI**: Best quality, $5 free credit
- **Multiple APIs**: App tries Hugging Face first, then OpenAI
- **Fallback**: Always has intelligent responses if APIs fail
- **Rate Limits**: Free tiers have limits, but generous

## 🆓 Cost Comparison

| Service | Free Tier | Quality | Setup |
|---------|-----------|---------|-------|
| Hugging Face | Unlimited | Good | ✅ Already done |
| OpenAI | $5 credit | Excellent | Easy |
| Claude | Limited | Excellent | Easy |
| Gemini | Generous | Good | Easy |
| Local AI | Free | Variable | Complex |

**Recommendation:** Start with Hugging Face (already working), upgrade to OpenAI for better quality!
