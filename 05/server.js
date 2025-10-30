/**
 * 目标：基于 http 模块创建 Web 服务程序
 *  1.1 加载 http 模块，创建 Web 服务对象
 *  1.2 监听 request 请求事件，设置响应头和响应体
 *  1.3 配置端口号并启动 Web 服务
 *  1.4 浏览器请求（http://localhost:3000）测试
 */

// 加载http模块 创建Web服务对象
const http = require('http')
const server = http.createServer()

// 监听事件 设置响应头和响应体
server.on('request', (request, response) => {
  // 响应内容 内容类型 普通文本 中文编码格式
  response.setHeader('Content-Type', 'text/plain;charset=utf-8')
  // 设置响应体内容
  response.end('欢迎使用')
})

// 配置端口号并启动服务
server.listen(3000, () => {
  console.log('服务启动')
})

// ctrl+c 停止服务