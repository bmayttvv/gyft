# AI Integration Documentation

This document explains how to use the AI functionality that has been integrated into the Next.js application.

## Overview

The AI functionality has been ported from the old Flask API (`oldapi.py`) to Next.js API routes. The system uses Google's Gemini 2.0 Flash model for generating courses, questions, and answering coding queries.

## API Endpoints

### 1. Course Generation
**Endpoint:** `POST /api/ai/generate-course`

**Request Body:**
```json
{
  "prompt": "JavaScript for beginners"
}
```

**Response:**
```json
{
  "response": "{\"t\":\"Course Title\",\"d\":\"Description\",\"l\":\"javascript\",\"c\":[...]}"
}
```

### 2. Question Generation
**Endpoint:** `POST /api/ai/generate-questions`

**Request Body:**
```json
{
  "prompt": "Course content in JSON format"
}
```

**Response:**
```json
{
  "response": "[{\"q\":\"Question text\",\"a1\":\"Option 1\",\"a2\":\"Option 2\",\"a3\":\"Option 3\",\"a4\":\"Option 4\",\"part\":0,\"correct\":\"a1\"}]"
}
```

### 3. Q&A
**Endpoint:** `POST /api/ai/qa`

**Request Body:**
```json
{
  "prompt": "What is a variable in programming?"
}
```

**Response:**
```json
{
  "response": "{\"a\":\"Detailed answer\",\"l\":\"python\"}"
}
```

## Frontend Usage

### Using the AI Utility Functions

Import the utility functions from `@/lib/ai`:

```typescript
import { generateCourse, generateQuestions, getAnswer, parseAIResponse } from '@/lib/ai';
```

### Example: Generating a Course

```typescript
const handleGenerateCourse = async (topic: string) => {
  try {
    const result = await generateCourse(topic);
    if (result.error) {
      console.error('Error:', result.error);
      return;
    }
    
    const courseData = parseAIResponse(result.response);
    console.log('Generated course:', courseData);
  } catch (error) {
    console.error('Failed to generate course:', error);
  }
};
```

### Example: Generating Questions

```typescript
const handleGenerateQuestions = async (courseContent: string) => {
  try {
    const result = await generateQuestions(courseContent);
    if (result.error) {
      console.error('Error:', result.error);
      return;
    }
    
    const questions = parseAIResponse(result.response);
    console.log('Generated questions:', questions);
  } catch (error) {
    console.error('Failed to generate questions:', error);
  }
};
```

### Example: Getting Q&A

```typescript
const handleQA = async (question: string) => {
  try {
    const result = await getAnswer(question);
    if (result.error) {
      console.error('Error:', result.error);
      return;
    }
    
    const answer = parseAIResponse(result.response);
    console.log('Answer:', answer);
  } catch (error) {
    console.error('Failed to get answer:', error);
  }
};
```

## Response Parsing

The AI responses are wrapped in markdown code blocks. Use the `parseAIResponse` function to extract the JSON:

```typescript
import { parseAIResponse } from '@/lib/ai';

// This handles responses like:
// ```json
// {"key": "value"}
// ```
const parsed = parseAIResponse(responseText);
```

## Test Page

Visit `/ai-test` to test all AI functionality with a simple interface.

## Configuration

The Gemini API key is hardcoded in the API routes. In a production environment, you should:

1. Move the API key to environment variables
2. Add rate limiting
3. Implement proper error handling
4. Add authentication/authorization

## Course Data Structure

Generated courses follow this structure:

```typescript
interface Course {
  t: string;        // Title
  d: string;        // Description
  l: string;        // Language
  c: Chapter[];     // Chapters
}

interface Chapter {
  n: string;        // Name
  d: string;        // Description
  s: Section[];     // Sections
}

interface Section {
  t: string;        // Title
  c: string;        // Content
}
```

## Question Data Structure

Generated questions follow this structure:

```typescript
interface Question {
  q: string;        // Question text
  a1: string;       // Option 1
  a2: string;       // Option 2
  a3: string;       // Option 3
  a4: string;       // Option 4
  part: number;     // Part index (0-based)
  correct: string;  // Correct answer ("a1", "a2", "a3", or "a4")
}
```

## Q&A Response Structure

Q&A responses follow this structure:

```typescript
interface QAResponse {
  a: string;        // Answer text
  l: string;        // Programming language
}
```

## Error Handling

All functions return objects with optional error properties:

```typescript
interface AIResponse {
  response: string;
  error?: string;
}
```

Always check for errors before processing the response:

```typescript
const result = await generateCourse(prompt);
if (result.error) {
  // Handle error
  console.error(result.error);
  return;
}
// Process successful response
const courseData = parseAIResponse(result.response);
``` 