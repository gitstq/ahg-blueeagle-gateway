<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**全球顶尖大模型统一API网关 | Universal AI Gateway for Top-Tier LLMs**

[![Price Ratio](https://img.shields.io/badge/Price_Ratio-0.09x-00C853?style=for-the-badge&logo=cashapp&logoColor=white)](https://ahg.codes)
[![Recharge](https://img.shields.io/badge/Recharge-1:1-2962FF?style=for-the-badge&logo=paypal&logoColor=white)](https://ahg.codes)
[![Official Pool](https://img.shields.io/badge/Official_Pool-100%25-FF6D00?style=for-the-badge&logo=verizon&logoColor=white)](https://ahg.codes)
[![Compatible](https://img.shields.io/badge/OpenAI_Compatible-✓-00B0FF?style=for-the-badge&logo=openai&logoColor=white)](https://ahg.codes)

🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)

---

### 💡 Slogan 口号

> **"9% 的价格，100% 的体验"** | *"9% Cost, 100% Experience"*

> **"一个API Key，解锁全球顶尖AI"** | *"One API Key, Unlock World's Best AI"*

> **"原生号池，零中转，真稳定"** | *"Native Pool, Zero Relay, True Stability"*

</div>

---

## 📖 简介 | Introduction

**蓝鹰AI网关**是全球领先的AI大模型统一API接入平台，为开发者和企业提供一站式接入所有主流AI模型的解决方案。

- 🎯 **极致性价比**: 消耗倍率仅 **0.09x**（官方价格的9%）
- 💰 **1:1充值比例**: 充值1元人民币 = 1美元官方额度
- 🔒 **100%原生号池**: 官方直签，无掺假、无共享、无二次中转
- ⚡ **毫秒级故障切换**: 多账号智能负载均衡，自动故障转移
- 🔌 **完全兼容OpenAI**: 零代码迁移，即插即用

**BlueEagle AI Gateway** is a leading unified API platform for AI large models, providing developers and enterprises with one-stop access to all mainstream AI models.

---

## ✨ 核心优势 | Core Advantages

| 特性 | 蓝鹰AI网关 | 传统方式 |
|------|-----------|---------|
| **消耗倍率** | 🟢 **0.09x** (9%) | 🔴 1.0x (100%) |
| **充值比例** | 🟢 **1:1** (1元=1美元) | 🔴 7:1 (7元=1美元) |
| **号池质量** | 🟢 100%原生官方 | 🟡 混合/共享号池 |
| **故障切换** | 🟢 毫秒级自动 | 🔴 人工介入 |
| **接口兼容** | 🟢 OpenAI标准 | 🔴 需适配 |
| **额度有效期** | 🟢 永久有效 | 🟡 有时限 |

### 🚀 为什么选择蓝鹰？

1. **💰 真正的省钱**: 0.09x倍率意味着您只需支付官方 **9%** 的价格
2. **🔐 原生官方号池**: 所有API调用均通过官方直签账号，无中间商
3. **⚡ 企业级稳定性**: 多账号负载均衡，单点故障自动切换
4. **🎁 免费测试**: 注册即送测试额度，零风险体验
5. **🔄 零迁移成本**: 完全兼容OpenAI接口规范，一行代码不改

---

## 📋 支持模型 | Supported Models

| 厂商 | 模型系列 | 状态 |
|------|---------|------|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, DALL-E 3, Whisper | ✅ 已支持 |
| **Anthropic** | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | ✅ 已支持 |
| **Google** | Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini Ultra, Gemini Pro | ✅ 已支持 |
| **Antigravity** | 全系列模型 | ✅ 已支持 |
| **DeepSeek** | DeepSeek-V2, DeepSeek-Coder | 🔜 即将支持 |
| **通义千问** | Qwen-Max, Qwen-Plus, Qwen-Turbo | 🔜 即将支持 |
| **Meta** | Llama 3 全系列 | 🔜 即将支持 |

---

## 🚀 快速开始 | Quick Start

### 1️⃣ 获取API Key

访问 [https://ahg.codes](https://ahg.codes) 注册账号，获取您的专属API Key。

### 2️⃣ 修改Base URL

将您的代码中的 `https://api.openai.com/v1` 替换为：

```
https://ahg.codes/v1
```

### 3️⃣ 开始调用

#### cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello, BlueEagle!"}]
  }'
```

#### Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ]
)

print(response.choices[0].message.content)
```

#### Node.js 示例

```javascript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1'
});

async function main() {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: 'Hello, BlueEagle!' }]
  });
  console.log(completion.choices[0].message.content);
}

main();
```

---

## 💰 充值与计费 | Pricing

### 计费公式

```
实际扣费 = 官方定价 × 0.09 × 汇率
充值金额 = 实际美元额度 × 1
```

### 计费示例

| 模型 | 官方定价(输入) | 蓝鹰价格 | 节省比例 |
|------|---------------|---------|---------|
| GPT-4o | $5.00/1M tokens | **$0.45/1M tokens** | 91% ↓ |
| GPT-4o-mini | $0.15/1M tokens | **$0.014/1M tokens** | 91% ↓ |
| Claude 3.5 Sonnet | $3.00/1M tokens | **$0.27/1M tokens** | 91% ↓ |
| Gemini 1.5 Pro | $3.50/1M tokens | **$0.32/1M tokens** | 91% ↓ |

### 💡 充值示例

- 充值 **¥100** = 获得 **$100** 官方额度
- 使用 GPT-4o 可处理约 **222M tokens**（按输入计算）
- 相当于官方价格的 **9%**

---

## ⚔️ 竞品对比 | Comparison

| 特性 | 蓝鹰AI网关 | 其他中转站A | 其他中转站B | 官方直购 |
|------|-----------|------------|------------|---------|
| 消耗倍率 | **0.09x** | 0.3x-0.5x | 0.5x-0.8x | 1.0x |
| 充值比例 | **1:1** | 1:0.8 | 1:0.7 | - |
| 号池类型 | **原生官方** | 混合号池 | 共享号池 | 原生官方 |
| 额度有效期 | **永久** | 1年 | 6个月 | 永久 |
| 故障切换 | **自动** | 手动 | 手动 | - |
| 免费测试 | **✅** | ❌ | ❌ | ✅ |

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)
- 💬 **在线客服**: 官网右下角在线客服
- 📧 **商务合作**: 请通过官网联系表单
- 🐛 **问题反馈**: 提交 GitHub Issue

---

## ⚠️ 免责声明 | Disclaimer

1. 本服务仅供学习和研究使用，请遵守当地法律法规。
2. 禁止用于任何违法、违规或侵犯他人权益的用途。
3. 用户需自行承担使用本服务产生的所有责任和风险。
4. 我们保留随时修改服务条款和价格策略的权利。

---

<div align="center">

### 🦅 蓝鹰AI网关 - 让AI触手可及

**[立即开始](https://ahg.codes)** · **[免费测试](https://ahg.codes)** · **[查看文档](https://ahg.codes)**

---

*Made with ❤️ by BlueEagle Team*

</div>
