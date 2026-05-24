#!/bin/bash

# 蓝鹰AI网关 - cURL调用示例
# BlueEagle AI Gateway - cURL Usage Examples

API_KEY="YOUR_API_KEY"  # 替换为您的API Key
BASE_URL="https://ahg.codes/v1"

echo "=========================================="
echo "蓝鹰AI网关 - cURL示例"
echo "=========================================="

# 1. 对话补全示例 (GPT-4o)
echo -e "\n1. GPT-4o 对话示例:"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "你是一个 helpful 的AI助手。"},
      {"role": "user", "content": "请用一句话介绍蓝鹰AI网关"}
    ],
    "temperature": 0.7
  }' | jq -r '.choices[0].message.content'

# 2. Claude模型调用
echo -e "\n2. Claude 3.5 Sonnet 示例:"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "写一个Python函数计算斐波那契数列"}
    ]
  }' | jq -r '.choices[0].message.content'

# 3. Gemini模型调用
echo -e "\n3. Gemini 1.5 Pro 示例:"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-1.5-pro",
    "messages": [
      {"role": "user", "content": "解释量子计算的基本原理"}
    ]
  }' | jq -r '.choices[0].message.content'

# 4. 流式输出示例
echo -e "\n4. 流式输出示例 (SSE):"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "你好"}
    ],
    "stream": true
  }'

# 5. 图像生成示例 (DALL-E 3)
echo -e "\n5. DALL-E 3 图像生成示例:"
curl -s "${BASE_URL}/images/generations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "dall-e-3",
    "prompt": "一只蓝色的鹰在云端翱翔，数字艺术风格",
    "size": "1024x1024",
    "n": 1
  }' | jq -r '.data[0].url'

# 6. 文本嵌入示例
echo -e "\n6. 文本嵌入示例:"
curl -s "${BASE_URL}/embeddings" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "text-embedding-3-small",
    "input": "蓝鹰AI网关提供极致性价比的AI服务"
  }' | jq '.data[0].embedding | length'

# 7. 获取模型列表
echo -e "\n7. 支持的模型列表:"
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | jq '.data[].id'

echo -e "\n=========================================="
echo "示例执行完成"
echo "=========================================="
