---
title: "Selenium WebDriver入门：编写你的第一个自动化脚本"
date: "2026-05-24"
excerpt: "从环境搭建到运行第一个Selenium自动化测试脚本，包含元素定位、操作、等待和断言，适合自动化测试零基础。"
tags: ["Selenium", "自动化测试", "WebDriver", "Python"]
---

## 什么是Selenium？

Selenium是Web自动化测试的事实标准。它能像真人一样操作浏览器：打开网页、点击按钮、输入文字、验证结果。

支持Python、Java、JavaScript等多种语言，兼容Chrome、Firefox、Edge等主流浏览器。

## 环境搭建

```bash
# 安装Selenium库
pip install selenium

# 下载ChromeDriver（自动管理版本）
pip install webdriver-manager
```

## 第一个自动化脚本

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

# 1. 启动浏览器
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
driver.maximize_window()

# 2. 打开网页
driver.get("https://www.baidu.com")

# 3. 定位搜索框，输入关键词
search_box = driver.find_element(By.ID, "kw")
search_box.send_keys("软件测试")

# 4. 点击搜索按钮
search_button = driver.find_element(By.ID, "su")
search_button.click()

# 5. 验证搜索结果
import time
time.sleep(2)
results = driver.find_elements(By.CSS_SELECTOR, ".result")
print(f"搜索到 {len(results)} 条结果")

# 6. 关闭浏览器
driver.quit()
```

## 八大元素定位方式

| 定位方式 | 示例 | 优先级 |
|----------|------|--------|
| ID | `find_element(By.ID, "username")` | ⭐⭐⭐ 最优先 |
| Name | `find_element(By.NAME, "email")` | ⭐⭐⭐ |
| CSS Selector | `find_element(By.CSS_SELECTOR, ".login-btn")` | ⭐⭐ 最灵活 |
| XPath | `find_element(By.XPATH, "//button[text()='登录']")` | ⭐⭐ |
| Class Name | `find_element(By.CLASS_NAME, "form-input")` | ⭐ |
| Tag Name | `find_element(By.TAG_NAME, "input")` | ⭐ |
| Link Text | `find_element(By.LINK_TEXT, "忘记密码")` | ⭐ |

> 优先使用ID和CSS Selector。XPath功能最强但可读性差，非必要不用。

## 等待策略

```python
# ❌ 不推荐：固定等待
time.sleep(3)

# ✅ 推荐：显式等待
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

wait = WebDriverWait(driver, 10)
element = wait.until(
    EC.presence_of_element_located((By.ID, "result"))
)
```

## 下一步

掌握了基础后，建议系统学习Playwright（新一代自动化框架）和Pytest测试框架。
