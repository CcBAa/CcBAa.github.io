/*
	Language Toggle
	English (default) / Chinese

	Each text exists once per language:
	- English: in the HTML, on the element with the data-i18n key.
	- Chinese: below, under the same key.
*/

(function () {

	var zh = {
		'header.tagline': '把麻煩的事，做成順手的系統。',
		'header.fields': '臺科大資訊安全碩士生，專注全端開發、自動化與 AI 應用',
		'home.txobserver.desc': '把台灣期貨與現貨 K 線圖，自動推播到 Discord 與 Telegram',
		'home.txobserver.kind': '個人專案',
		'home.whateat.desc': '用 AI 推薦餐廳，並說明推薦的理由',
		'home.whateat.kind': '畢業專題',
		'home.kmcss.desc': '企業客服滿意度調查與服務管理系統',
		'home.kmcss.kind': '廣運實習專案',
		'nav.intro': '介紹',
		'nav.work': '作品',
		'nav.experience': '經歷',
		'nav.about': '關於',
		'nav.contact': '聯絡',
		'intro.heading': '介紹',
		'intro.p1': '嗨，我是陳柏安 (BO-AN CHEN)。<br />目前就讀於臺灣科技大學資訊管理系資訊安全科技與管理碩士班。',
		'intro.p2': '我喜歡用科技讓事情變得更簡單、順手。',
		'intro.p3': '不管是打造一個 App、串接 AI，還是設計一套系統流程，我最在意的是：使用的人覺得順手有幫助。',
		'intro.p4': '我相信好的產品來自於理解人的需求——不只是技術上能做到，而是用起來真的舒服。這也是我做每個專案時最重視的事。',
		'intro.p5': '歡迎來逛逛，了解更多關於我的故事。',
		'intro.btn': '查看我的專案',
		'work.heading': '作品',
		'work.description': '這裡是我的精選專案。點擊任一專案了解更多。',
		'work.whateat.title': 'WhatEat APP',
		'work.whateat.short': 'AI 智慧餐廳推薦應用程式',
		'whateat.title': 'WhatEat APP',
		'whateat.subtitle': 'AI 智慧餐廳推薦',
		'whateat.problem.title': '問題',
		'whateat.problem.desc': '「要吃什麼」很難決定，關鍵字搜尋也幫不上太多忙。人心裡想的是「安靜、可以久坐的地方」，多數 App 卻要你先選料理類型或星等。',
		'whateat.role.title': '我的角色',
		'whateat.role.desc': '大學畢業專題，兩人團隊的組長兼全端開發，工作涵蓋 Flutter App 與 Flask 後端。',
		'whateat.approach.title': '做法',
		'whateat.approach.1': '<strong>理解需求：</strong>由語言模型把日常說法轉成結構化的查詢條件。',
		'whateat.approach.2': '<strong>找出真實餐廳：</strong>先查自己的 SQL Server 資料庫，候選不足時才呼叫 Google Places API，並把新結果存回資料庫。',
		'whateat.approach.3': '<strong>依個人排序：</strong>依使用者偏好、評分與距離排列候選餐廳。',
		'whateat.approach.4': '<strong>說明理由：</strong>每個推薦都附上簡短原因，讓使用者自己判斷適不適合。',
		'whateat.challenges.title': '難題',
		'whateat.challenges.1': '<strong>避免 AI 編造餐廳：</strong>語言模型可能說出不存在的店。我們讓它只負責理解需求和撰寫理由，餐廳本身一律來自資料庫與 Google Places。',
		'whateat.challenges.2': '<strong>兼顧自然對話與可信結果：</strong>自由輸入用起來輕鬆，卻不容易查詢。先轉成固定條件，對話可以保持自然，搜尋結果也比較穩定。',
		'whateat.results.title': '成果',
		'whateat.results.1': '獲得專題競賽第三名。',
		'whateat.results.2': '完成可操作的 App，涵蓋對話式搜尋、地圖選點、附理由的推薦、評分與個人偏好設定，畫面如下方截圖。',
		'whateat.results.3': '作為臺灣科技大學資訊管理系的實務專題發表成果，專題海報如上圖。',
		'whateat.screenshots': '應用程式截圖',
		'whateat.gallery.search': '對話式搜尋',
		'whateat.gallery.map': '地圖視覺化選擇',
		'whateat.gallery.recommendation': 'AI 推薦結果',
		'whateat.gallery.detail': '推薦理由與詳情',
		'whateat.gallery.rating': '評分與回饋',
		'whateat.gallery.preferences': '個人化偏好設定',
		'whateat.tech.title': '技術架構',
		'whateat.tech.desc': 'Flutter, Python (Flask), SQL Server, Gemini / OpenAI, Google Places API',
		'whateat.team.title': '團隊成員',
		'whateat.back': '← 返回作品集',
		'work.kmcss.title': 'KM_CSS',
		'work.kmcss.short': '企業客服滿意度調查與服務管理系統',
		'kmcss.title': 'KM_CSS',
		'kmcss.subtitle': '客服滿意度調查與服務管理系統',
		'kmcss.problem.title': '問題',
		'kmcss.problem.desc': '售後服務會產生滿意度問卷、服務通報與工程進度等資料。KM_CSS 是我在廣運實習期間開發的系統，把這些資料集中在一起，讓同仁在同一個地方追蹤與檢視。',
		'kmcss.role.title': '我的角色',
		'kmcss.role.desc': '全端開發（實習專案）。我開發了 Flask 後端、SQLite 資料庫與 Vue.js 3 管理介面。',
		'kmcss.approach.title': '做法',
		'kmcss.approach.1': '<strong>收集：</strong>客戶透過專屬連結填寫問卷，也能用線上表單通報問題並上傳照片。',
		'kmcss.approach.2': '<strong>分流：</strong>語言模型把每筆通報分為緊急、中等或一般，並寫出一句摘要。',
		'kmcss.approach.3': '<strong>追蹤：</strong>工程案件、報價與狀態，和客戶、員工資料放在同一套系統，並與 ERP 同步資料。',
		'kmcss.approach.4': '<strong>檢視：</strong>儀表板依客戶、服務類型與期間呈現滿意度，並把評分連結到負責的技師。',
		'kmcss.challenges.title': '難題',
		'kmcss.challenges.1': '<strong>讓客戶免帳號也能填寫：</strong>每個問卷連結都有獨立的 Token，可以設定期限或停用，客戶能直接作答，存取權限也不會失控。',
		'kmcss.challenges.2': '<strong>不同身分看到不同內容：</strong>系統把管理員、部門成員與訪客分成三級權限，並在伺服器端驗證輸入資料。',
		'kmcss.results.title': '成果',
		'kmcss.results.1': '完成具備七個主要功能區的管理系統，從儀表板、工程進度，到問卷回應與滿意度分析。',
		'kmcss.results.2': 'AI 分流可實際運作：下方截圖的範例中，造成產線停擺的輸送帶斷裂被標為緊急，例行檢查則標為一般。',
		'kmcss.tech.title': '技術架構',
		'kmcss.tech.desc': 'Flask (Python), SQLite, Vue.js 3, Element Plus, Chart.js, Groq AI (LLM)',
		'kmcss.screenshots': '系統截圖',
		'kmcss.screenshots.note': '截圖中的資料皆為模擬資料。',
		'kmcss.gallery.dashboard': '管理儀表板',
		'kmcss.gallery.engineering': '工程進度',
		'kmcss.gallery.customers': '客戶統計分析',
		'kmcss.gallery.survey': '問卷回應',
		'kmcss.gallery.service': '服務統計',
		'kmcss.gallery.ai': 'AI 客服通報分析',
		'kmcss.gallery.login': '管理員登入',
		'kmcss.back': '← 返回作品集',
		'work.txobserver.title': 'TX-Observer',
		'work.txobserver.short': '台灣期貨 + 現貨 K 線自動推播系統',
		'txobserver.title': 'TX-Observer',
		'txobserver.subtitle': '台灣期貨 + 現貨 K 線自動推播系統',
		'txobserver.problem.title': '問題',
		'txobserver.problem.desc': '台指期分日盤與夜盤，夜盤一路到清晨五點，同時還要留意加權與櫃買兩個現貨指數，很難一直守在看盤軟體前。TX-Observer 接手這件事：按時畫好 K 線圖，直接送到 Discord 與 Telegram。',
		'txobserver.role.title': '我的角色',
		'txobserver.role.desc': '獨立開發。從資料抓取、K 棒重組、圖表繪製、雙平台推播，到 Linux 伺服器部署，全部由我完成。',
		'txobserver.approach.title': '做法',
		'txobserver.approach.1': '<strong>資料：</strong>透過永豐金 Shioaji API 抓取 1 分 K，在本地重組成 5 分 K、60 分 K 與日 K。',
		'txobserver.approach.2': '<strong>圖表：</strong>一張圖放兩個週期（期貨為 60 分 K 加 5 分 K，現貨為日 K 加 60 分 K），附五條均線與最高、最低價標注。',
		'txobserver.approach.3': '<strong>排程：</strong>先查交易所行事曆，再確認交易時段，休市日不推播。每月結算日，台指期訊息會自動加上提醒。',
		'txobserver.approach.4': '<strong>推播：</strong>圖片直接上傳至 Discord 與 Telegram，不依賴外部圖床。',
		'txobserver.challenges.title': '難題',
		'txobserver.challenges.1': '<strong>小型伺服器記憶體不足：</strong>服務的記憶體上限是 1.5 GB，但一張期貨圖要從約 6.1 萬筆 1 分 K 算起。我調整了處理順序，在開始繪圖前先釋放原始資料。',
		'txobserver.challenges.2': '<strong>K 棒跨時段混在一起：</strong>直接重組可能把日盤尾端和夜盤開頭併成同一根。程式遇到超過 70 分鐘的空白就先切開，再各自重組。',
		'txobserver.challenges.3': '<strong>資料停住卻看不出來：</strong>盤中的期貨 K 棒落後超過 10 分鐘時，程式會比對即時快照，分辨是資料伺服器延遲還是登入過期，必要時自動重新登入。',
		'txobserver.results.title': '成果',
		'txobserver.results.1': '完整交易日最多排定 33 張圖，涵蓋三個商品：台指期 21 張，加權與櫃買共 12 張。',
		'txobserver.results.2': '雙平台都能送達：下方截圖是 2026 年 4 月 11 日清晨五點的收盤總結，同時出現在 Discord 與 Telegram。',
		'txobserver.results.3': '原始碼已在 GitHub 公開。',
		'txobserver.tech.title': '技術架構',
		'txobserver.tech.desc': 'Python, Shioaji API, pandas, matplotlib / mplfinance, APScheduler, Discord Webhook, Telegram Bot API, Linux systemd',
		'txobserver.screenshots': '系統截圖',
		'txobserver.gallery.chart': '60K + 5K 合圖',
		'txobserver.gallery.discord': 'Discord 推播畫面',
		'txobserver.gallery.telegram': 'Telegram 推播畫面',
		'txobserver.links.title': '連結',
		'txobserver.back': '← 返回作品集',
		'about.heading': '關於',
		'about.skills.title': '技能',
		'about.skills.programming': '程式語言：',
		'about.skills.frameworks': '框架與工具：',
		'about.skills.databases': '資料庫：',
		'about.skills.other': '其他：',
		'about.education.title': '學歷',
		'about.education.school': '國立臺灣科技大學',
		'about.education.master': '資訊管理系資訊安全科技與管理碩士班（在學）',
		'about.education.degree': '資訊管理系學士（2026 年畢業）',
		'about.education.courses': '相關課程：資料庫管理、軟體工程、畢業專題',
		'about.interests.title': '興趣愛好',
		'about.interests.1': '旅遊，探索不同的地方',
		'about.interests.2': '研究工具及自動化',
		'about.interests.3': '遊戲、動漫、健身、Web3',
		'about.goals.title': '目標',
		'about.goals.short.label': '短期目標：',
		'about.goals.short.desc': '完成碩士學業，累積業界實務經驗',
		'about.goals.long.label': '長期目標：',
		'about.goals.long.desc': '深耕自動化、量化交易與 Web3 領域',
		'about.traits.title': '個人特質',
		'about.traits.1': '注重細節，對效率有極高追求',
		'about.traits.2': '喜歡用簡潔優雅的方案解決複雜問題',
		'about.traits.3': '擅長溝通，能有效連結技術與非技術觀點',
		'about.traits.4': '具團隊合作經驗，善於協作',
		'about.resume': '下載履歷',
		'about.resume.toast.title': '喔喔！還在趕工中...',
		'about.resume.toast.desc': '履歷正在精心製作中，<br>再等等嗎！🛠️',
		'contact.heading': '聯絡',
		'contact.name': '姓名',
		'contact.email': '信箱',
		'contact.message': '訊息',
		'contact.send': '送出訊息',
		'contact.reset': '清除',
		'footer.copy': '&copy; 2026 陳柏安. 設計: <a href="https://html5up.net">HTML5 UP</a>.',
		'exp.heading': '經歷',
		'exp.0.date': '2026',
		'exp.0.title': 'TX-Observer — 個人專案',
		'exp.0.desc': '獨立開發全自動台灣期貨與現貨指數 K 線圖推播系統，部署於無頭 Linux 伺服器，雙平台推播至 Discord 與 Telegram。',
		'exp.0.tag': '獨立開發',
		'exp.1.date': '2025',
		'exp.1.title': 'KM_CSS — 廣運實習',
		'exp.1.desc': '開發企業級客服滿意度調查與服務管理系統，使用 Flask、Vue.js 3 與 SQLite 完成全端開發。',
		'exp.1.tag': '全端開發',
		'exp.2.date': '2025',
		'exp.2.title': 'WhatEat APP — 畢業專題',
		'exp.2.desc': '擔任組長並負責全端開發，使用 Flutter、Flask 與 Gemini API 打造 AI 智慧餐廳推薦應用程式。',
		'exp.2.tag': '組長 / 全端開發',
		'exp.4.date': '2026 – 至今',
		'exp.4.title': '臺灣科技大學',
		'exp.4.desc': '資訊管理系資訊安全科技與管理碩士班。',
		'exp.4.tag': '學歷',
		'exp.3.date': '2022 – 2026',
		'exp.3.title': '臺灣科技大學',
		'exp.3.desc': '資訊管理系學士。',
		'exp.3.tag': '學歷',
		'project.home': '首頁',
		'project.others': '其他專案'
	};

	// Texts with no element of their own in the HTML
	var ui = {
		en: { 'close': 'Close', 'lang.toggle': '中文' },
		zh: { 'close': '關閉', 'lang.toggle': 'EN' }
	};


	// English is whatever the page's HTML says. Remember it before the first switch.
	var english = {};

	function rememberEnglish() {
		document.querySelectorAll('[data-i18n]').forEach(function (el) {
			var key = el.getAttribute('data-i18n');
			if (english[key] === undefined) {
				english[key] = el.tagName === 'INPUT' ? el.value : el.innerHTML;
			}
		});
	}

	// Current language
	var currentLang = 'en';

	function applyLang(lang) {
		currentLang = lang;
		localStorage.setItem('lang', lang);
		var data = lang === 'zh' ? zh : english;

		// Update all elements with data-i18n attribute
		document.querySelectorAll('[data-i18n]').forEach(function (el) {
			var key = el.getAttribute('data-i18n');
			if (data[key] !== undefined) {
				if (el.tagName === 'INPUT') {
					el.value = data[key];
				} else {
					el.innerHTML = data[key];
				}
			}
		});

		// Update dynamically-created close buttons (added by main.js)
		document.querySelectorAll('.close').forEach(function (el) {
			el.textContent = ui[lang]['close'];
		});

		// Update toggle button text
		var toggleBtn = document.getElementById('lang-toggle');
		if (toggleBtn) {
			toggleBtn.textContent = ui[lang]['lang.toggle'];
		}

		// Update html lang attribute
		document.documentElement.lang = lang === 'en' ? 'en' : 'zh-TW';

		console.log('Language set to:', lang);
	}

	// Toggle language function - exposed globally
	window.toggleLanguage = function () {
		var newLang = currentLang === 'en' ? 'zh' : 'en';
		applyLang(newLang);
	};

	// Initialize on DOM ready
	function init() {
		rememberEnglish();

		// Apply saved language or default to English
		var savedLang = localStorage.getItem('lang') || 'en';
		applyLang(savedLang);
	}

	// Multiple initialization methods for reliability
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}

	// Also re-apply on window load (for dynamically created elements like .close buttons)
	window.addEventListener('load', function () {
		var savedLang = localStorage.getItem('lang') || 'en';
		applyLang(savedLang);
	});

})();
