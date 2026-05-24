---
title: "自动化测试面试15问：从框架选型到CI/CD集成"
date: "2026-05-27"
excerpt: "自动化测试岗位面试高频问题：Selenium/Playwright对比、框架设计、数据驱动、CI/CD集成、测试报告，附详细答案。"
tags: ["面试", "自动化测试", "Selenium", "Playwright"]
---

## 框架与工具篇

### Q1: 你做自动化测试选Selenium还是Playwright？为什么？

- **新项目**推荐Playwright：API更现代、自动等待、网络拦截、执行更快
- **公司已有Selenium体系**：继续用Selenium更实际，迁移成本高
- 关键不是争论哪个更好，而是**根据实际场景做选择**

### Q2: 你有做过自动化测试框架吗？介绍一下你的框架。

分层架构：

```
测试用例层（Test Cases）
    ↓ 调用
页面对象层（Page Objects）
    ↓ 调用
基础工具层（Utils/Helpers）
    ↓ 调用
WebDriver / Playwright API
```

- **Page Object层**：每个页面一个类，封装元素定位和操作方法
- **测试用例层**：调用PO方法，用Pytest组织用例
- **工具层**：日志、截图、报告生成、配置管理

### Q3: 数据驱动测试怎么做？

```python
import pytest

test_data = [
    ("admin", "123456", True),
    ("admin", "wrong", False),
    ("", "123456", False),
]

@pytest.mark.parametrize("username,password,expected", test_data)
def test_login(username, password, expected):
    result = login(username, password)
    assert result == expected
```

一套测试逻辑 + 多组数据 = 覆盖更多场景。

## CI/CD篇

### Q4: 自动化测试怎么集成到CI/CD？

```yaml
name: Run E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - run: pip install -r requirements.txt
      - run: playwright install --with-deps
      - run: pytest tests/ --html=report.html
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: test-report
          path: report.html
```

每次提交代码自动跑测试，失败阻止合并。

## 常见延伸问题

### Q5: 自动化测试的ROI怎么衡量？

不是所有测试都适合自动化。适合自动化的场景：
- **重复执行频率高**（回归测试用例）
- **数据驱动场景多**（不同输入验证）
- **稳定不变的功能**（避免频繁改脚本）

不适合的场景：
- **只执行一次的测试**
- **UI频繁变动的页面**
- **探索性测试**
