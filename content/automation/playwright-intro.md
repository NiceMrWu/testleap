---
title: "Playwright vs Selenium：新一代自动化框架深度对比"
date: "2026-05-25"
excerpt: "Playwright的安装、第一个脚本、自动等待、网络拦截、多浏览器支持，以及和Selenium的详细对比和选型建议。"
tags: ["Playwright", "自动化测试", "框架对比"]
---

## Playwright是什么？

Playwright是微软开源的Web自动化测试框架。和Selenium相比，它是新一代产品，设计更现代化，API更简洁。

## 安装

```bash
# 一条命令搞定：安装库 + 下载浏览器
npm init playwright

# 或Python版本
pip install playwright
playwright install
```

不需要单独下载驱动，Playwright管理所有浏览器二进制文件。

## 第一个Playwright脚本（Python）

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)
    page = browser.new_page()

    page.goto("https://www.baidu.com")
    page.fill("#kw", "软件测试")
    page.click("#su")
    page.wait_for_selector(".result")

    results = page.query_selector_all(".result")
    print(f"找到 {len(results)} 条结果")

    browser.close()
```

注意到和Selenium的区别了吗？Playwright不需要显式等待，代码更简洁。

## 核心优势

### 1. 自动等待

```python
# Selenium需要手动等待
wait.until(EC.element_to_be_clickable((By.ID, "btn")))
element.click()

# Playwright自动等待可点击
page.click("#btn")  # 自动重试直到元素就绪
```

### 2. 网络拦截

```python
# Mock API响应（Selenium做不到）
page.route("**/api/users", lambda route: route.fulfill(
    status=200,
    body='{"name": "测试用户"}'
))
```

### 3. 多浏览器支持

```python
browser = p.chromium.launch()  # Chrome
browser = p.firefox.launch()   # Firefox
browser = p.webkit.launch()    # Safari
```

## Playwright vs Selenium 选型指南

| 维度 | Playwright | Selenium |
|------|-----------|----------|
| 学习曲线 | 低（API简洁） | 中（需学等待策略） |
| 执行速度 | 快 | 较慢 |
| 自动等待 | ✅ 内置 | ❌ 需手动 |
| 网络拦截 | ✅ 强大 | ❌ 不支持 |
| 多浏览器 | Chromium/Firefox/WebKit | 全部主流浏览器 |
| 社区生态 | 增长快 | 更成熟 |

**建议**：新项目优先选Playwright。如果公司已有大量Selenium用例，继续用Selenium也完全没有问题。
