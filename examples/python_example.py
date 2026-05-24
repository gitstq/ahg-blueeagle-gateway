"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

安装依赖:
pip install openai
"""

from openai import OpenAI

# 配置API客户端
client = OpenAI(
    api_key="YOUR_API_KEY",  # 替换为您的API Key
    base_url="https://ahg.codes/v1"
)


def chat_completion_example():
    """对话补全示例"""
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "你是一个 helpful 的AI助手。"},
                {"role": "user", "content": "请介绍一下蓝鹰AI网关的优势"}
            ],
            temperature=0.7,
            max_tokens=1000
        )
        print("AI回复:")
        print(response.choices[0].message.content)
        print(f"\n消耗tokens: {response.usage.total_tokens}")
    except Exception as e:
        print(f"错误: {e}")


def stream_chat_example():
    """流式对话示例"""
    try:
        stream = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "user", "content": "讲一个关于AI的短故事"}
            ],
            stream=True
        )
        
        print("AI回复(流式):")
        for chunk in stream:
            if chunk.choices[0].delta.content is not None:
                print(chunk.choices[0].delta.content, end="", flush=True)
        print()
    except Exception as e:
        print(f"错误: {e}")


def claude_example():
    """Claude模型调用示例"""
    try:
        response = client.chat.completions.create(
            model="claude-3-5-sonnet-20241022",
            messages=[
                {"role": "user", "content": "用Python写一个快速排序算法"}
            ],
            max_tokens=2000
        )
        print("Claude回复:")
        print(response.choices[0].message.content)
    except Exception as e:
        print(f"错误: {e}")


def gemini_example():
    """Gemini模型调用示例"""
    try:
        response = client.chat.completions.create(
            model="gemini-1.5-pro",
            messages=[
                {"role": "user", "content": "解释什么是机器学习"}
            ]
        )
        print("Gemini回复:")
        print(response.choices[0].message.content)
    except Exception as e:
        print(f"错误: {e}")


def image_generation_example():
    """图像生成示例 (DALL-E)"""
    try:
        response = client.images.generate(
            model="dall-e-3",
            prompt="一只穿着西装的猫头鹰在办公室里工作，卡通风格",
            size="1024x1024",
            quality="standard",
            n=1
        )
        print(f"图片URL: {response.data[0].url}")
    except Exception as e:
        print(f"错误: {e}")


def embedding_example():
    """文本嵌入示例"""
    try:
        response = client.embeddings.create(
            model="text-embedding-3-small",
            input="蓝鹰AI网关提供极致性价比的AI服务"
        )
        print(f"嵌入维度: {len(response.data[0].embedding)}")
        print(f"前5个值: {response.data[0].embedding[:5]}")
    except Exception as e:
        print(f"错误: {e}")


if __name__ == "__main__":
    print("=" * 50)
    print("蓝鹰AI网关 - Python示例")
    print("=" * 50)
    
    # 运行示例
    chat_completion_example()
    print("\n" + "=" * 50 + "\n")
    
    # stream_chat_example()
    # claude_example()
    # gemini_example()
    # image_generation_example()
    # embedding_example()
