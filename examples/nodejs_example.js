/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 * 
 * 安装依赖:
 * npm install openai
 */

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',  // 替换为您的API Key
  baseURL: 'https://ahg.codes/v1'
});

/**
 * 对话补全示例
 */
async function chatCompletionExample() {
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: '你是一个 helpful 的AI助手。' },
        { role: 'user', content: '请介绍一下蓝鹰AI网关的优势' }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });
    
    console.log('AI回复:');
    console.log(response.choices[0].message.content);
    console.log(`\n消耗tokens: ${response.usage.total_tokens}`);
  } catch (error) {
    console.error('错误:', error.message);
  }
}

/**
 * 流式对话示例
 */
async function streamChatExample() {
  try {
    const stream = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'user', content: '讲一个关于AI的短故事' }
      ],
      stream: true
    });
    
    console.log('AI回复(流式):');
    for await (const chunk of stream) {
      if (chunk.choices[0]?.delta?.content) {
        process.stdout.write(chunk.choices[0].delta.content);
      }
    }
    console.log();
  } catch (error) {
    console.error('错误:', error.message);
  }
}

/**
 * Claude模型调用示例
 */
async function claudeExample() {
  try {
    const response = await client.chat.completions.create({
      model: 'claude-3-5-sonnet-20241022',
      messages: [
        { role: 'user', content: '用JavaScript写一个快速排序算法' }
      ],
      max_tokens: 2000
    });
    
    console.log('Claude回复:');
    console.log(response.choices[0].message.content);
  } catch (error) {
    console.error('错误:', error.message);
  }
}

/**
 * Gemini模型调用示例
 */
async function geminiExample() {
  try {
    const response = await client.chat.completions.create({
      model: 'gemini-1.5-pro',
      messages: [
        { role: 'user', content: '解释什么是机器学习' }
      ]
    });
    
    console.log('Gemini回复:');
    console.log(response.choices[0].message.content);
  } catch (error) {
    console.error('错误:', error.message);
  }
}

/**
 * 图像生成示例 (DALL-E)
 */
async function imageGenerationExample() {
  try {
    const response = await client.images.generate({
      model: 'dall-e-3',
      prompt: '一只穿着西装的猫头鹰在办公室里工作，卡通风格',
      size: '1024x1024',
      quality: 'standard',
      n: 1
    });
    
    console.log(`图片URL: ${response.data[0].url}`);
  } catch (error) {
    console.error('错误:', error.message);
  }
}

/**
 * 文本嵌入示例
 */
async function embeddingExample() {
  try {
    const response = await client.embeddings.create({
      model: 'text-embedding-3-small',
      input: '蓝鹰AI网关提供极致性价比的AI服务'
    });
    
    console.log(`嵌入维度: ${response.data[0].embedding.length}`);
    console.log(`前5个值: ${response.data[0].embedding.slice(0, 5)}`);
  } catch (error) {
    console.error('错误:', error.message);
  }
}

// 运行示例
console.log('='.repeat(50));
console.log('蓝鹰AI网关 - Node.js示例');
console.log('='.repeat(50));

// 执行示例
chatCompletionExample();
// streamChatExample();
// claudeExample();
// geminiExample();
// imageGenerationExample();
// embeddingExample();
