import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const allowedTypes = [
      'text/javascript',
      'text/x-python',
      'application/json',
      'text/plain',
      'text/typescript',
      'text/html',
      'text/css',
    ];

    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(js|ts|py|json|txt|html|css|jsx|tsx)$/)) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload a code file (JS, TS, Python, etc.)' },
        { status: 400 }
      );
    }

    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File size exceeds 10MB limit' }, { status: 400 });
    }

    const fileContent = await file.text();

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `You are an expert code analyzer. Analyze the following code file and provide:
1. A summary of what the code does
2. Potential bugs or issues
3. Performance improvements
4. Best practice suggestions
5. Security concerns (if any)

File name: ${file.name}
File content:
\`\`\`
${fileContent}
\`\`\`

Please provide a detailed analysis.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const analysis = response.text();

    return NextResponse.json({
      filename: file.name,
      size: file.size,
      type: file.type,
      analysis,
    });
  } catch (error: any) {
    console.error('Upload API Error:', error);

    if (error.message?.includes('API key')) {
      return NextResponse.json(
        { error: 'Gemini API key not configured. Please add GEMINI_API_KEY to your .env file.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ error: 'Failed to process file upload' }, { status: 500 });
  }
}
