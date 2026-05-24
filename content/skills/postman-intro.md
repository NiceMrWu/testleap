---
title: "Postman接口测试从入门到熟练：5个核心功能"
date: "2026-05-22"
excerpt: "新手友好的Postman教程，覆盖请求构造、环境变量、断言脚本、集合运行、Newman命令行5大核心功能。"
tags: ["Postman", "接口测试", "API测试"]
---

## 为什么测试要学接口测试？

现代软件架构中，前后端分离是最常见的模式。后端提供API接口，前端调用这些接口。**接口层的Bug往往比UI层Bug影响范围更大**，所以接口测试是测试工程师的必备技能。

Postman是目前最流行的接口测试工具，免费版功能就足够日常使用。

## 1. 发送第一个请求

打开Postman，创建一个GET请求：

```
GET https://jsonplaceholder.typicode.com/posts/1
```

你会收到一个JSON响应，包含id、title、body等字段。这就是一个最简单的接口调用。

## 2. 环境变量管理

在实际项目中，测试环境和生产环境的URL不同。手动切换很麻烦。

Postman支持创建环境变量：

```json
// Dev环境
{
  "base_url": "https://dev-api.example.com",
  "token": "dev-token-xxx"
}
```

使用时用双花括号引用：`{{"{{base_url}}"}}/users`

## 3. 断言脚本（Tests）

Postman使用JavaScript编写测试断言：

```javascript
// 验证状态码
pm.test("状态码是200", function () {
    pm.response.to.have.status(200);
});

// 验证响应时间
pm.test("响应时间小于500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// 验证返回数据格式
pm.test("返回数据包含id", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('id');
});
```

## 4. 集合运行器（Collection Runner）

把多个接口加入Collection后，可以批量运行：

1. 点击Collection名称旁的 ▶ 按钮
2. 选择"Run"
3. 设置迭代次数和延迟时间
4. 查看汇总报告：通过/失败数、平均响应时间

## 5. Newman命令行运行

Newman是Postman的命令行工具，可以集成到CI/CD：

```bash
# 安装
npm install -g newman

# 运行集合
newman run my-collection.json -e dev-env.json

# 生成HTML报告
newman run my-collection.json -r html
```

## 常见接口测试场景

| 场景 | 验证点 |
|------|--------|
| 正常请求 | 返回正确数据、状态码200 |
| 参数缺失 | 返回错误提示、状态码400 |
| 参数异常 | 返回错误码、不发生崩溃 |
| Token过期 | 返回401 |
| 并发请求 | 数据一致性 |
