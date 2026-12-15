
from flask import Flask

# 创建一个 Flask 应用
app = Flask(__name__)


# 定义网站首页的访问路由
@app.route("/")
def home():
    return "<h1>Hello, Wongfox!</h1><p>我的第二个个人网站。</p>"


# 定义关于页面的访问路由
@app.route("/about")
def about():
    return "<h1>About Me</h1><p>欢迎了解我的个人网站。</p>"


# 启动本地 Web 服务器
if __name__ == "__main__":
    app.run(debug=True)