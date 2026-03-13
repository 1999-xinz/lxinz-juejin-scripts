// ==UserScript==
// @name         Lxinz-掘金自动签到助手
// @namespace    http://tampermonkey.net/
// @version      0.0.1
// @description  Lxinz-半自动掘金自动签到助手
// @author       Lxinz
// @match        *://*/*
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.deleteValue
// @grant        GM.getTab
// @grant        GM.getTabs
// @grant        GM.saveTab
// @grant        GM.addElement
// @grant        unsafeWindow
// @grant        GM.openInTab
// @run-at       document-end
// @noframes
// ==/UserScript==

(async function () {
	'use strict';

	const targetPage = 'https://juejin.cn/user/center/signin'; // 掘金签到页面地址
	const currentDate = new Date().toLocaleDateString(); // 获取当前日期（本地格式）
	const storedDate = await GM.getValue('signTime', ''); // 读取上次签到的日期（默认空字符串）

	// 如果已经签到（存储的日期和今天一样），终止脚本执行
	if (storedDate === currentDate) {
		console.log('今日已签到，无需重复执行');
		return;
	}

	// 显示签到成功提示框
	function showSuccessMessage(text = '掘金自动签到成功', duration = 3000) {
		const el = GM.addElement(document.body, 'div', {
			textContent: text,
			style: `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #DAF7E1;
            color: #0C9B4A;
            padding: 10px 16px;
            font-size: 14px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
            z-index: 99999;
            opacity: 0;
            transition: opacity 0.3s ease, transform 0.3s ease;
          `,
		});

		// 动画效果：渐显+下移
		requestAnimationFrame(() => {
			el.style.opacity = '1';
			el.style.transform = 'translateX(-50%) translateY(10px)';
		});

		// 指定时间后自动移除提示框
		setTimeout(() => {
			el.style.opacity = '0';
			el.style.transform = 'translateX(-50%) translateY(0)';
			setTimeout(() => el.remove(), 3000);
		}, duration);
	}

	//   尝试执行签到操作（仅在签到页使用）
	const trySignIn = () => {
		unsafeWindow.addEventListener('load', () => {
			setTimeout(() => {
				const signBtn = document.querySelector('.code-calender button.btn'); // 查找签到按钮
				if (signBtn) {
					if (signBtn.innerText.includes('立即签到')) {
						signBtn.click(); // 模拟点击签到按钮
					}
					// 无论是否签到成功，都保存当前日期作为签到日期
					GM.setValue('signTime', currentDate);
					window.close();
				}
			}, 1000);
		});
	};

	if (!location.href.startsWith(targetPage)) {
		const tgTab = GM.openInTab(targetPage);
		tgTab.onclose = () => {
			showSuccessMessage('签到页已关闭');
		};
	}
	trySignIn();
})();
