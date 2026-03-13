## Lxinz 掘金自动签到/抽奖助手(篡改猴)

## 使用说明：

> 自动签到版本使用sign-scripts.js
>
> 签到/抽奖版本使用sign-lotto-scripts.js
>
> 将对应脚本代码复制到篡改猴（油猴）脚本中启用即可
>
> ps：部分比如itab等自定义导航标签页会阻止脚本执行，是正常现象，在打开正常使用的tab标签页时，会触发脚本执行，当前执行后，不会重复执行。

## 内置功能函数：

- @grant GM.getValue：读取脚本持久化存储的数据（如上次签到日期）。
- @grant GM.setValue：写入持久化数据（如记录今天已签到）。
- @grant GM.deleteValue：删除某个持久化键值。
- @grant GM.getTab：获取“当前标签页专属状态对象”（初始常见是 {}，这是正常的）。
- @grant GM.getTabs：获取该脚本已登记的所有标签页状态对象，用于多标签协调。
- @grant GM.saveTab：把当前标签页状态保存回去（例如保存 isMainPage 标记）。
- @grant GM.addElement：安全地向页面插入 DOM 元素（你用它做成功提示浮层）。
- @grant unsafeWindow：访问页面本身的 window 上下文（与脚本沙箱区分）。
- @grant GM.openInTab：从脚本打开新标签页（可后台打开并监听关闭）。
- @run-at document-end：在 DOM 解析完成后执行脚本，通常比 document-body 更稳定。

## 📄 许可证

个人学习使用，按需修改。
