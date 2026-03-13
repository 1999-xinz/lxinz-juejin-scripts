// ==UserScript==
// @name         Lxinz-掘金自动签到/抽奖助手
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

	const targetSignPage = 'https://juejin.cn/user/center/signin'; // 掘金签到页面地址
	const targetLottoPage = 'https://juejin.cn/user/center/lottery'; // 掘金抽奖页面地址
	const signPath = '/user/center/signin';
	const lottoPath = '/user/center/lottery';
	const currentPath = window.location.pathname;
	const currentDate = new Date().toLocaleDateString(); // 获取当前日期（本地格式）
	const storedSignDate = await GM.getValue('signTime', '');
	const storedLottoDate = await GM.getValue('lottoTime', '');

	// 当天已完成签到+抽奖：直接退出，避免重复提示
	if (storedSignDate === currentDate && storedLottoDate === currentDate) {
		return;
	}

	// 显示签到成功提示框
	function showSuccessMessage(text = '掘金自动签到成功', duration = 3000) {
		const el = document.createElement('div');
		el.textContent = text;
		el.style.cssText = `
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
					`;
		document.body.appendChild(el);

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

	// 签到页：签到后打开抽奖页
	const trySignIn = () => {
		setTimeout(async () => {
			const signBtn = document.querySelector('.code-calender button.btn'); // 查找签到按钮
			if (signBtn && signBtn.innerText.includes('立即签到')) {
				signBtn.click(); // 模拟点击签到按钮
			}
			await GM.setValue('signTime', currentDate);
			showSuccessMessage('签到已完成，准备抽奖', 1200);
			if ((await GM.getValue('lottoTime', '')) !== currentDate) {
				setTimeout(() => {
					GM.openInTab(targetLottoPage, {
						active: false,
						insert: true,
						setParent: true,
					});
					window.close();
				}, 1200);
				return;
			}
			setTimeout(() => window.close(), 1200);
		}, 1000);
	};

	// 抽奖页：点击抽奖按钮一次，提示并关闭页面
	const tryLotto = () => {
		setTimeout(async () => {
			const turntableBtn = document.querySelector('#turntable-item-0');
			if (turntableBtn) {
				turntableBtn.click();
			}
			await GM.setValue('lottoTime', currentDate);
			showSuccessMessage('抽奖已完成，6秒后关闭', 6000);
			setTimeout(() => {
				window.close();
				setTimeout(() => {
					if (!document.hidden) {
						window.open('', '_self');
						window.close();
					}
				}, 300);
			}, 6000);
		}, 1000);
	};

	if (currentPath === signPath) {
		trySignIn();
		return;
	}

	if (currentPath === lottoPath) {
		tryLotto();
		return;
	}

	if (storedSignDate !== currentDate) {
		GM.openInTab(targetSignPage, {
			active: false,
			insert: true,
			setParent: true,
		});
		return;
	}

	if (storedLottoDate !== currentDate) {
		GM.openInTab(targetLottoPage, {
			active: false,
			insert: true,
			setParent: true,
		});
	}
})();
