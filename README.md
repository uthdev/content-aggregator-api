# Smart Content Aggregator API

A RESTful API for a content aggregator service with AI-powered automatic summary generation. Built with NestJS, TypeScript, MongoDB, and integrated with multiple AI providers for intelligent content processing.

## 🚀 Features

- **Article Management**: Create, read, update, and delete articles with automatic AI-powered summarization
- **User Management**: Create user profiles with interests
- **Interaction Tracking**: Record user interactions (views, likes) with articles
- **AI-Powered Summaries**: Automatic summary generation using OpenAI, Hugging Face, or extractive algorithms
- **Advanced Search**: Filter articles by author and search across title, content, and summary
- **Soft Delete**: Articles are soft-deleted to maintain data integrity
- **Comprehensive API Documentation**: Interactive Swagger/OpenAPI documentation

## 🛠 Tech Stack

- **Framework**: NestJS (Node.js/TypeScript)
- **Database**: MongoDB with Mongoose ODM
- **AI Integration**: OpenAI GPT-4, Hugging Face BART, Custom Extractive Algorithm
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Package Manager**: pnpm

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v5.0 or higher)
- pnpm package manager

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone [content-aggregator-api](https://github.com/uthdev/content-aggregator-api.git)
cd content-aggregator-api
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGO_URI=mongodb://localhost:27017/content_aggregator

# AI Configuration
AI_PROVIDER=extractive  # Options: openai, huggingface, extractive
OPENAI_API_KEY=sk-your_openai_key_here  # Optional: for OpenAI integration
HUGGINGFACE_API_KEY=hf_your_huggingface_key_here  # Optional: for Hugging Face integration
```

### 4. Database Setup

Ensure MongoDB is running on your system:

```bash
# Start MongoDB (varies by OS)
# macOS with Homebrew:
brew services start mongodb-community

# Ubuntu:
sudo systemctl start mongod

# Windows: Start MongoDB service from Services panel
```

### 5. Run the Application

```bash
# Development mode with hot reload
pnpm run start:dev

# Production mode
pnpm run start:prod

# Watch mode
pnpm run start
```

## 📚 API Documentation

### Interactive Documentation

- **Swagger UI**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- **Base API URL**: [http://localhost:3000/api/v1](http://localhost:3000/api/v1)

## 🔗 API Endpoints

### Articles

#### 1. Create Article

- **Endpoint**: `POST /api/v1/articles`
- **Description**: Create a new article with optional automatic summary generation
- **Request Body**:

```json
{
  "title": "The Future of Artificial Intelligence",
  "content": "Artificial intelligence is rapidly transforming industries across the globe. From healthcare to finance, AI technologies are enabling unprecedented levels of automation and insight. Machine learning algorithms can now process vast amounts of data to identify patterns that humans might miss. As we look toward the future, AI will continue to evolve and reshape how we work, live, and interact with technology.",
  "author": "John Doe",
  "summary": "",
  "tags": ["AI", "Technology", "Future", "Machine Learning"]
}
```

- **Response**: Created article with auto-generated summary (if summary was empty)

### Successful Article Creation

  ```json
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "The Future of Artificial Intelligence",
    "content": "Artificial intelligence is rapidly transforming...",
    "author": "John Doe",
    "summary": "AI is transforming industries globally through automation and insights. Machine learning processes vast data to identify patterns humans miss. AI will continue evolving and reshaping work, life, and technology interactions.",
    "tags": ["AI", "Technology", "Future"],
    "isDeleted": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
  ```

#### 2. Get All Articles (with Pagination & Filtering)

- **Endpoint**: `GET /api/v1/articles`
- **Query Parameters**:
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Items per page (default: 10, max: 100)
  - `author` (optional): Filter by exact author name (case-insensitive)
  - `search` (optional): Search in title, content, and summary
- **Examples**:

```bash
# Basic pagination
GET /api/v1/articles?page=1&limit=5

# Filter by author
GET /api/v1/articles?author=John Doe

# Search articles
GET /api/v1/articles?search=artificial intelligence

# Combined filters
GET /api/v1/articles?author=John Doe&search=AI&page=1&limit=10
```

- **Response**: Paginated list of articles

### Paginated Articles Response

  ```json
  {
    "data": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Article Title",
        "author": "John Doe",
        "summary": "Article summary...",
        "createdAt": "2024-01-15T10:30:00.000Z"
      }
    ],
    "meta": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
  ```

#### 3. Get Single Article

- **Endpoint**: `GET /api/v1/articles/:id`
- **Example**: `GET /api/v1/articles/507f1f77bcf86cd799439011`

#### 4. Update Article

- **Endpoint**: `PUT /api/v1/articles/:id`
- **Request Body** (all fields optional):

```json
{
  "title": "Updated: The Future of AI and Machine Learning",
  "content": "Updated content here...",
  "author": "John Doe",
  "summary": "Updated summary",
  "tags": ["AI", "ML", "Technology", "Innovation"]
}
```

#### 5. Delete Article (Soft Delete)

- **Endpoint**: `DELETE /api/v1/articles/:id`
- **Example**: `DELETE /api/v1/articles/507f1f77bcf86cd799439011`

### Users

#### 1. Create User

- **Endpoint**: `POST /api/v1/users`
- **Description**: Create a new user profile with unique username
- **Request Body**:

```json
{
  "username": "johndoe123",
  "interests": ["technology", "artificial intelligence", "programming", "science"]
}
```

### Interactions

#### 1. Record Interaction

- **Endpoint**: `POST /api/v1/interactions`
- **Description**: Record user interaction with an article
- **Request Body**:

```json
{
  "userId": "507f1f77bcf86cd799439011",
  "articleId": "507f1f77bcf86cd799439012",
  "interactionType": "like"
}
```

- **Interaction Types**: `view`, `like`

## 🤖 AI Integration Details

### Stretch Goal Implementation: AI-Powered Summary Generation

This project implements **Option B: AI-Powered Summary Generation** from the stretch goals.

#### How It Works

1. **Automatic Detection**: When an article is created without a summary (empty or null), the system automatically generates one
2. **Multi-Provider Support**: Three different approaches based on configuration:
   - **OpenAI GPT-4**: High-quality abstractive summaries
   - **Hugging Face BART**: Free AI-powered summaries
   - **Extractive Algorithm**: Custom TF-IDF-based sentence extraction
3. **Graceful Fallback**: If AI services fail, automatically falls back to extractive summarization
4. **Rate Limiting**: Built-in rate limiting to prevent API abuse

#### Configuration

```bash
# Use OpenAI (requires API key)
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your_key_here

# Use Hugging Face (requires API key)
AI_PROVIDER=huggingface
HUGGINGFACE_API_KEY=hf_your_key_here

# Use extractive algorithm (no API key needed)
AI_PROVIDER=extractive
```

#### Technical Implementation

- **OpenAI Integration**: Uses GPT-4-mini model with optimized prompts for concise summaries
- **Hugging Face Integration**: Uses facebook/bart-large-cnn model for summarization
- **Custom Extractive Algorithm**: Implements TF-IDF-like sentence scoring to extract key sentences
- **Error Handling**: Comprehensive error handling with automatic fallbacks
- **Performance**: Rate limiting and timeout controls for external API calls

## 🧪 Testing the API

### Using cURL

#### Create a User

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser123",
    "interests": ["technology", "science"]
  }'
```

#### Create an Article (with auto-summary)

```bash
curl -X POST http://localhost:3000/api/v1/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Introduction to Machine Learning",
    "content": "Machine learning is a subset of artificial intelligence that focuses on algorithms that can learn and make decisions from data. It has applications in various fields including healthcare, finance, and technology. The field continues to grow rapidly with new techniques and applications being developed regularly.",
    "author": "Jane Smith",
    "tags": ["ML", "AI", "Technology"]
  }'
```

#### Record an Interaction

```bash
curl -X POST http://localhost:3000/api/v1/interactions \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_FROM_PREVIOUS_RESPONSE",
    "articleId": "ARTICLE_ID_FROM_PREVIOUS_RESPONSE",
    "interactionType": "like"
  }'
```

### Using Postman

Import the following collection or use the Swagger UI at `http://localhost:3000/api-docs` for interactive testing.

## 🏗 Architecture & Design Decisions

### Database Schema Design

- **MongoDB**: Chosen for flexibility with article content and easy scaling
- **Mongoose ODM**: Provides schema validation and relationship management
- **Indexing**: Strategic indexes on frequently queried fields (author, createdAt, text search)
- **Soft Delete**: Maintains data integrity while allowing content removal

### API Design Patterns

- **RESTful Design**: Standard HTTP methods and status codes
- **DTO Validation**: Comprehensive input validation using class-validator
- **Error Handling**: Consistent error responses with proper HTTP status codes
- **Pagination**: Cursor-based pagination for efficient large dataset handling

### Service Layer Architecture

- **Separation of Concerns**: Each module handles its own domain logic
- **Dependency Injection**: Clean service dependencies using NestJS DI container
- **Service Composition**: Interactions service uses Users and Articles services (not direct DB access)

### AI Integration Strategy

- **Provider Abstraction**: Easy switching between AI providers
- **Fallback Mechanism**: Ensures system reliability even when external services fail
- **Rate Limiting**: Prevents API abuse and manages costs
- **Configurable**: Environment-based configuration for different deployment scenarios

## 🎯 Production-Level ML Recommendation System Design

*Note: While I chose to implement the AI-powered summary generation (Option B), here's how I'd tackle building a production recommendation system if I were to approach Option C:*

Honestly, building a recommendation system that actually works in production is way more complex than most people think. It's not just about throwing some collaborative filtering at the problem and calling it a day.

### What Data Would I Actually Collect?

First off, I'd want to capture everything users do, not just the obvious stuff. Sure, we already have likes in our current system, but that's barely scratching the surface.

The real goldmine is in the implicit behavior - how long someone actually reads an article (not just clicks on it), whether they scroll to the bottom, if they come back to read more from the same author. I'd also track search queries because that tells you what people are actively looking for, not just what they stumble upon.

Time patterns matter too. Someone who reads tech articles at 9 AM on weekdays is probably looking for work-related content, while weekend evening readers might want something more casual.

For the content side, I'd go beyond just tags. Article length, reading difficulty, even the sentiment of the content could be useful features. Some people prefer quick reads, others want deep dives.

### How I'd Build the Training Pipeline

I'd probably start simple and iterate. My first approach would be a nightly batch job that pulls all the interaction data from MongoDB, dumps it into S3, and runs some basic collaborative filtering. Nothing fancy - just find users with similar reading patterns and recommend articles they liked.

For the actual training, I'd use SageMaker because dealing with infrastructure is a pain and I'd rather focus on the model. I'd start with matrix factorization - it's old school but it works. Then maybe add some content-based filtering using article embeddings.

The tricky part is evaluation. You can't just look at accuracy metrics because recommendations are about discovery, not prediction. I'd probably use something like NDCG to measure ranking quality, but honestly, the real test is whether people actually engage with the recommendations.

### Serving Recommendations in Real-Time

This is where it gets interesting. You can't just run your model on every request - that would be way too slow. I'd pre-compute recommendations for active users and store them in Redis. For new users or edge cases, I'd fall back to some simple content-based rules.

I'd build this as a separate service because mixing ML inference with your main API is asking for trouble. Something goes wrong with the model, and suddenly your whole app is down.

For really fast similarity searches, I'd probably use something like Pinecone or Weaviate. They're built for this kind of thing and handle the vector operations much better than trying to roll your own.

### A/B Testing the Whole Thing

This is probably the most important part and where most people mess up. You can't just flip a switch and replace your old system. I'd start by showing ML recommendations to maybe 10% of users and see what happens.

The metrics I'd watch aren't just click-through rates. I'd look at session length, return visits, and whether people are actually finishing the articles they click on. Sometimes a lower click-through rate is actually better if people are engaging more deeply with the content.

I'd run the test for at least a month because user behavior has weekly patterns, and you need to account for that. Also, there's always a novelty effect where anything new performs better initially.

### Technology Choices

For the data pipeline, I'd use Airflow to orchestrate everything. It's not the sexiest tool, but it's reliable and everyone knows how to use it. Kafka for real-time events if we need them, but honestly, batch processing might be fine to start.

For model training, SageMaker like I mentioned, with MLflow for experiment tracking. I've seen too many teams lose track of which model version is actually running in production.

The serving infrastructure would be pretty standard - Docker containers, probably on Kubernetes if we're feeling fancy, but honestly, a few EC2 instances behind a load balancer might be simpler to start.

### The Real Challenge

Here's the thing nobody talks about: the hardest part isn't the ML, it's the data engineering. Getting clean, consistent data from all your different sources, handling schema changes, dealing with missing data - that's where you'll spend most of your time.

Also, recommendation systems have this chicken-and-egg problem. You need user data to make good recommendations, but you need good recommendations to get users to engage and generate data. Starting with some simple rule-based recommendations (like "popular articles in your interests") isn't a bad idea while you're building up the ML system.

The other reality is that most of the value comes from getting the basics right - good content, fast loading times, decent search. A fancy ML system won't save you if your fundamental user experience is broken.
