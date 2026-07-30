import { C as __toESM, t as require_jsx_runtime, y as require_react } from "../index.js";
//#region app/data.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var documentTypes = [
	{
		number: "01",
		title: "Декларация соответствия",
		eyebrow: "Для большинства товаров",
		text: "Обычно нужна взрослой косметике и парфюмерии. Регистрируется на основании испытаний."
	},
	{
		number: "02",
		title: "СГР",
		eyebrow: "Для специальных категорий",
		text: "Как правило, требуется детской косметике, пилингам, средствам для депиляции и ряду составов."
	},
	{
		number: "03",
		title: "Отказное письмо",
		eyebrow: "Только после идентификации",
		text: "Подтверждает, что конкретный товар не входит в обязательные перечни. Не заменяет декларацию или СГР."
	},
	{
		number: "04",
		title: "Маркировка и этикетка",
		eyebrow: "Отдельная проверка",
		text: "Сверяем обязательные сведения, EAC, документ и применимость системы «Честный знак»."
	}
];
var risks = [
	["Запрос площадки", "Маркетплейс запросил документ уже после размещения товара."],
	["Партия в пути", "Поставка готова, а процедура до сих пор не определена."],
	["Импорт", "Документы зарубежного поставщика не действуют в ЕАЭС автоматически."],
	["Расхождения", "Название, состав или изготовитель на этикетке не совпадают с документом."],
	["Неверный код", "Ошибка в классификации ведёт к неподходящей схеме оформления."],
	["Задержка запуска", "Товар закуплен, но карточку или поставку нельзя запустить."]
];
var products = [
	{
		id: "mascara",
		title: "Тушь для ресниц",
		result: "Обычно декларация",
		note: "Проверим состав и назначение",
		kind: "mascara",
		tone: "#321c2d"
	},
	{
		id: "lip",
		title: "Помада и блеск",
		result: "Обычно декларация",
		note: "Проверим маркировку",
		kind: "lipstick",
		tone: "#9a3153"
	},
	{
		id: "tone",
		title: "Тон, консилер, пудра",
		result: "Обычно декларация",
		note: "Проверим ассортимент",
		kind: "jar",
		tone: "#c58f7b"
	},
	{
		id: "care",
		title: "Кремы и сыворотки",
		result: "Обычно декларация",
		note: "Проверим назначение",
		kind: "dropper",
		tone: "#8d534d"
	},
	{
		id: "hair",
		title: "Шампуни и маски",
		result: "Обычно декларация",
		note: "Проверим состав",
		kind: "bottle",
		tone: "#6d724d"
	},
	{
		id: "perfume",
		title: "Духи и парфюмерия",
		result: "Обычно декларация",
		note: "Проверим схему поставки",
		kind: "bottle",
		tone: "#6e3c59"
	},
	{
		id: "nails",
		title: "Лак и гель-лак",
		result: "Обычно декларация",
		note: "Нужна проверка состава",
		kind: "bottle",
		tone: "#51233c"
	},
	{
		id: "hair-color",
		title: "Краска для волос",
		result: "Как правило, СГР",
		note: "Проверим назначение",
		kind: "tube",
		tone: "#b95d43"
	},
	{
		id: "depilation",
		title: "Средства для депиляции",
		result: "Как правило, СГР",
		note: "Проверим маркировку",
		kind: "tube",
		tone: "#805b74"
	},
	{
		id: "peeling",
		title: "Пилинги",
		result: "Как правило, СГР",
		note: "Проверим способ применения",
		kind: "jar",
		tone: "#9e574f"
	},
	{
		id: "kids",
		title: "Детская косметика",
		result: "Как правило, СГР",
		note: "Проверим возраст",
		kind: "bottle",
		tone: "#d18c87"
	},
	{
		id: "accessories",
		title: "Кисти и аксессуары",
		result: "Определяется отдельно",
		note: "Возможны другие регламенты",
		kind: "mascara",
		tone: "#77635c"
	}
];
var segments = [
	[
		"seller",
		"Селлер маркетплейса",
		"Документы для карточки, поставки и ответа на запрос площадки."
	],
	[
		"importer",
		"Импортёр",
		"Проверка документов производителя, состава, заявителя и маркировки."
	],
	[
		"manufacturer",
		"Российский производитель",
		"Оформление до запуска серии и проверка этикетки."
	],
	[
		"brand",
		"Владелец бренда",
		"Корректная схема для контрактного производства и заявителя."
	],
	[
		"distributor",
		"Дистрибьютор",
		"Аудит документов поставщика под конкретный ассортимент."
	]
];
var auditItems = [
	"Назначение товара",
	"Возраст потребителя",
	"Состав",
	"Страна производства",
	"Изготовитель",
	"Заявитель",
	"Коды ТН ВЭД и ОКПД 2",
	"Применимый регламент",
	"Необходимость испытаний",
	"Маркировка упаковки",
	"Знак EAC",
	"Система «Честный знак»",
	"Требования маркетплейса",
	"Серия или отдельная партия"
];
var processSteps = [
	[
		"01",
		"Получаем данные",
		"Название, состав, фото упаковки и сведения об изготовителе."
	],
	[
		"02",
		"Определяем процедуру",
		"Идентифицируем товар, регламент и необходимый документ."
	],
	[
		"03",
		"Фиксируем план",
		"Перечень работ, документов, стоимость и сроки до старта."
	],
	[
		"04",
		"Оформляем",
		"При необходимости организуем испытания и регистрацию."
	],
	[
		"05",
		"Передаём результат",
		"Документ, проверка реестра и рекомендации по маркировке."
	]
];
var faqItems = [
	["Какой документ нужен на косметику?", "Для большинства взрослой косметики обычно нужна декларация соответствия. Для специальных категорий может требоваться СГР. Точный вывод делается после идентификации товара."],
	["Нужен ли сертификат на тушь или карандаш для губ?", "Как правило, рассматривается декларация соответствия, а не сертификат. Схема подтверждается после проверки назначения, состава и маркировки."],
	["Чем декларация отличается от СГР?", "Декларация подтверждает соответствие требованиям техрегламента на основании доказательств. СГР требуется для отдельных категорий из установленного перечня и подтверждает государственную регистрацию продукции."],
	["Можно ли оформить один документ на несколько товаров?", "Иногда однородный ассортимент можно объединить, если совпадают ключевые характеристики, изготовитель и требования. Решение принимается после анализа товарной линейки."],
	["Какие документы нужны на импортную косметику?", "Потребуются сведения об изготовителе, составе, продукции и заявителе в ЕАЭС. Иностранные документы оцениваются, но не заменяют обязательную процедуру автоматически."],
	["Подойдут ли документы китайского или корейского производителя?", "Сами по себе — не всегда. Нужно проверить область действия, заявителя, состав продукции и возможность обращения товара в ЕАЭС."],
	["Нужна ли документация для Wildberries и Ozon?", "Для законного обращения товара требуется установленный документ независимо от площадки. Маркетплейс также может запросить сведения для карточки товара."],
	["Когда можно оформить отказное письмо?", "Только если после идентификации выяснится, что товар не подлежит обязательной сертификации или декларированию. Оно не заменяет декларацию или СГР."],
	["Нужна ли маркировка «Честный знак»?", "Она действует для ряда товарных групп. Применимость определяется по кодам и характеристикам конкретной продукции."],
	["Что потребуется для расчёта стоимости?", "Название и назначение товара, состав, страна и изготовитель, фото этикетки, а также информация о партии или серийном выпуске."],
	["Нужно ли отправлять образцы продукции?", "Для процедур с испытаниями образцы обычно нужны. Их количество и требования лаборатории определяются после выбора схемы."],
	["Можно ли оформить документ до ввоза товара?", "В ряде схем подготовку можно начать заранее. Возможность оформления зависит от заявителя, производителя, образцов и выбранной процедуры."],
	["Что делать, если изменился состав или производитель?", "Нужно проверить, сохраняется ли область действия документа. Существенные изменения могут потребовать новых испытаний или переоформления."],
	["Нужно ли проверять текст этикетки?", "Да. Сведения на упаковке должны соответствовать требованиям регламента и данным разрешительного документа."]
];
//#endregion
//#region app/company.ts
var company = {
	brand: "Beauty Docs",
	descriptor: "Разрешительная документация для beauty-бизнеса",
	legalName: "Название юридического лица",
	phoneDisplay: "+7 (000) 000-00-00",
	phoneHref: "tel:+70000000000",
	email: "hello@example.ru",
	address: "Адрес и реквизиты компании",
	privacyHref: "/privacy",
	consentHref: "/consent",
	messengerHref: "",
	siteUrl: "https://example.ru"
};
//#endregion
//#region app/LandingClient.tsx
var import_jsx_runtime = require_jsx_runtime();
var quizQuestions = [
	{
		key: "product_category",
		title: "Что вы продаёте?",
		options: [
			"Декоративная косметика",
			"Уход за лицом",
			"Уход за волосами",
			"Парфюмерия",
			"Косметика для детей",
			"Средства для ногтей",
			"Средства для депиляции",
			"Другое"
		]
	},
	{
		key: "user_type",
		title: "Кто вы?",
		options: [
			"Продавец маркетплейса",
			"Импортёр",
			"Производитель",
			"Владелец бренда",
			"Дистрибьютор"
		]
	},
	{
		key: "production_country",
		title: "Где произведён товар?",
		options: [
			"Россия",
			"Китай",
			"Корея",
			"Турция",
			"Страна ЕАЭС",
			"Другая страна",
			"Производство ещё не выбрано"
		]
	},
	{
		key: "product_stage",
		title: "На каком этапе товар?",
		options: [
			"Только выбираю товар",
			"Есть образец",
			"Заказал партию",
			"Товар уже в России",
			"Товар уже продаётся",
			"Маркетплейс запросил документы"
		]
	}
];
function analyticsParams(extra = {}) {
	if (typeof window === "undefined") return extra;
	const query = new URLSearchParams(window.location.search);
	return {
		current_path: window.location.pathname,
		utm_source: query.get("utm_source") || void 0,
		utm_medium: query.get("utm_medium") || void 0,
		utm_campaign: query.get("utm_campaign") || void 0,
		utm_content: query.get("utm_content") || void 0,
		utm_term: query.get("utm_term") || void 0,
		...extra
	};
}
function track(event, params = {}) {
	if (typeof window === "undefined") return;
	const data = analyticsParams(params);
	const target = window;
	target.dataLayer = target.dataLayer || [];
	target.dataLayer.push({
		event,
		...data
	});
	if (typeof target.ym === "function") target.ym(void 0, "reachGoal", event, data);
}
function formatPhone(value) {
	const digits = value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
	if (!digits) return "";
	const parts = (digits.startsWith("7") ? digits : `7${digits}`).slice(1);
	let result = "+7";
	if (parts.length) result += ` (${parts.slice(0, 3)}`;
	if (parts.length >= 3) result += ")";
	if (parts.length > 3) result += ` ${parts.slice(3, 6)}`;
	if (parts.length > 6) result += `-${parts.slice(6, 8)}`;
	if (parts.length > 8) result += `-${parts.slice(8, 10)}`;
	return result;
}
function isPhoneValid(value) {
	return value.replace(/\D/g, "").length === 11;
}
async function sendLead(payload) {
	const response = await fetch("/api/leads", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload)
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok) throw new Error(data.message || "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.");
	return data;
}
function ArrowIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		children: "↗"
	});
}
function CheckIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "check-icon",
		"aria-hidden": "true",
		children: "✓"
	});
}
function ProductVisual({ product, large = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `product-visual product-${product.kind}${large ? " product-visual-large" : ""}`,
		style: { "--product-tone": product.tone },
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "product-cap" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "product-body",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "product-label" })
		})]
	});
}
function Header({ onCta }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "site-header",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container header-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "brand",
					href: "#top",
					"aria-label": `${company.brand} — на главную`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-mark",
						children: "B"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: company.brand }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "документы для beauty-бизнеса" })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "menu-toggle",
					type: "button",
					"aria-expanded": open,
					"aria-controls": "site-nav",
					onClick: () => setOpen((value) => !value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Открыть меню"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					id: "site-nav",
					className: open ? "nav-open" : "",
					"aria-label": "Основная навигация",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#documents",
							onClick: () => setOpen(false),
							children: "Документы"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#products",
							onClick: () => setOpen(false),
							children: "Товары"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#process",
							onClick: () => setOpen(false),
							children: "Как работаем"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#marketplaces",
							onClick: () => setOpen(false),
							children: "Маркетплейсы"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#faq",
							onClick: () => setOpen(false),
							children: "FAQ"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "header-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "header-phone",
						href: company.phoneHref,
						onClick: () => track("cosmetics_phone_click", { source: "header" }),
						children: company.phoneDisplay
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button button-small",
						type: "button",
						onClick: onCta,
						children: "Узнать стоимость"
					})]
				})
			]
		})
	});
}
function LeadForm({ id, context, title, compact = false, onProductChange }) {
	const [phone, setPhone] = (0, import_react.useState)("");
	const [productName, setProductName] = (0, import_react.useState)(context.product);
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [honeypot, setHoneypot] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [message, setMessage] = (0, import_react.useState)("");
	const [started, setStarted] = (0, import_react.useState)(false);
	const startForm = () => {
		if (!started) {
			setStarted(true);
			track("cosmetics_form_start", {
				source: context.source,
				product_category: context.product,
				user_type: context.segment
			});
		}
	};
	const submit = async (event) => {
		event.preventDefault();
		if (!isPhoneValid(phone)) {
			setStatus("error");
			setMessage("Введите телефон полностью: +7 и 10 цифр.");
			return;
		}
		if (!consent) {
			setStatus("error");
			setMessage("Подтвердите согласие на обработку персональных данных.");
			return;
		}
		setStatus("loading");
		setMessage("");
		track("cosmetics_form_submit", {
			source: context.source,
			product_category: productName || context.product,
			user_type: context.segment
		});
		try {
			await sendLead({
				phone,
				productName,
				source: context.source,
				productCategory: context.product,
				userType: context.segment,
				consent,
				website: honeypot,
				pageUrl: window.location.href,
				referrer: document.referrer,
				utm: analyticsParams()
			});
			setStatus("success");
			setMessage("Заявка принята. Специалист свяжется с вами после проверки данных.");
			track("cosmetics_form_success", {
				source: context.source,
				product_category: productName || context.product,
				user_type: context.segment
			});
		} catch (error) {
			setStatus("error");
			setMessage(error instanceof Error ? error.message : "Не удалось отправить заявку.");
			track("cosmetics_form_error", {
				source: context.source,
				product_category: productName || context.product,
				user_type: context.segment
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		id,
		className: `lead-form${compact ? " lead-form-compact" : ""}`,
		onSubmit: submit,
		noValidate: true,
		onFocus: startForm,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "form-kicker",
				children: "Бесплатный экспресс-разбор"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Определим возможную процедуру и скажем, какие данные нужны для точного расчёта." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "form-fields",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Телефон *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "tel",
					autoComplete: "tel",
					inputMode: "tel",
					placeholder: "+7 (___) ___-__-__",
					value: phone,
					onChange: (event) => setPhone(formatPhone(event.target.value)),
					"aria-invalid": status === "error" && !isPhoneValid(phone),
					required: true
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Название товара" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					placeholder: "Например, сыворотка для лица",
					value: productName,
					onChange: (event) => {
						setProductName(event.target.value);
						onProductChange?.(event.target.value);
					}
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "honeypot",
				"aria-hidden": "true",
				children: ["Ваш сайт", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					tabIndex: -1,
					autoComplete: "off",
					value: honeypot,
					onChange: (event) => setHoneypot(event.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "consent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: consent,
					onChange: (event) => setConsent(event.target.checked),
					required: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Согласен с ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: company.consentHref,
						children: "обработкой данных"
					}),
					" и ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: company.privacyHref,
						children: "политикой конфиденциальности"
					}),
					"."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button button-wide",
				type: "submit",
				disabled: status === "loading" || status === "success",
				children: [
					status === "loading" ? "Отправляем…" : status === "success" ? "Заявка отправлена" : "Проверить товар бесплатно",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `form-message form-message-${status}`,
				role: status === "error" ? "alert" : "status",
				"aria-live": "polite",
				children: message
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "form-gift",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Подарок" }), " Чек-лист проверки карточки и этикетки"]
			})
		]
	});
}
function Hero({ onCta }) {
	const heroProducts = [
		products[1],
		products[3],
		products[5]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "hero",
		id: "top",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-glow hero-glow-one" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-glow hero-glow-two" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container hero-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "breadcrumbs",
							"aria-label": "Хлебные крошки",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/",
									children: "Главная"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Документы на косметику" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "eyebrow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0 ₽" }), " предварительная проверка категории"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Запустите косметику без переделки документов" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-lead",
							children: "Определим, что нужно вашему товару — декларация, СГР или другой документ. Сверим состав, этикетку, маркировку и требования площадки."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button",
								type: "button",
								onClick: () => onCta("hero"),
								children: ["Узнать, какой документ нужен ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "button button-ghost",
								href: "/checklist-kosmetika.pdf",
								download: true,
								onClick: () => track("cosmetics_primary_cta_click", { source: "hero_checklist" }),
								children: "Скачать чек-лист"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-proof",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), " До закупки"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), " Перед поставкой"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), " После запроса маркетплейса"] })
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-visual",
					"aria-label": "Косметические товары и проверенный документ",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "visual-caption",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pulse-dot" }), " Товар проходит идентификацию"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "product-stage",
							children: [heroProducts.map((product, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `hero-product hero-product-${index + 1}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductVisual, {
									product,
									large: true
								})
							}, product.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "document-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "document-top",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Проверка" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "✓" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "document-lines",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "document-stamp",
										children: [
											"ТР ТС",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "009/2011" })
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "visual-result",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Результат разбора" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Документ + маркировка + этикетка" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container offer-rail",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Определим документ" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Проверим этикетку" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Составим план запуска" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/checklist-kosmetika.pdf",
						download: true,
						onClick: () => track("cosmetics_primary_cta_click", { source: "offer_rail" }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "PDF" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Чек-лист в подарок" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
						]
					})
				]
			})
		]
	});
}
function DocumentTypes({ onCta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "documents",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading split-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-label",
						children: "Сначала — идентификация"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Не каждому товару нужен «сертификат»" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Процедура зависит от назначения, состава, возраста потребителя и схемы поставки. Поэтому мы сначала разбираем товар." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "document-grid",
					children: documentTypes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `document-type-card${index === 0 ? " featured-card" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "card-number",
								children: item.number
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "card-eyebrow",
								children: item.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.text }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "text-link",
								onClick: () => onCta("document_type"),
								children: ["Проверить мой товар ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
							})
						]
					}, item.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "regulation-bar",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "regulation-number",
						children: "009"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "ТР ТС 009/2011" }), " — базовый регламент для парфюмерно-косметической продукции."] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://eec.eaeunion.org/comission/department/deptexreg/tr/bezopParfum.php",
						target: "_blank",
						rel: "noreferrer",
						children: ["Официальный источник ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
					})]
				})
			]
		})
	});
}
function RiskSection({ onCta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section section-dark",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container risk-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "risk-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-label section-label-light",
						children: "Цена ошибки"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Не откладывайте документы до момента, когда товар уже завис" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Начинаем с идентификации товара — так ниже риск неподходящей процедуры и повторных расходов." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "button button-light",
						type: "button",
						onClick: () => onCta("document_type"),
						children: ["Разобрать мой случай ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "risk-grid",
				children: risks.map(([title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
				] }, title))
			})]
		})
	});
}
function ProductCategories({ selected, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section section-blush",
		id: "products",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading centered-heading",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "section-label",
							children: "Быстрый старт"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Выберите свой товар" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Покажем предварительное направление. Точный документ подтвердим после проверки состава и назначения." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "product-grid",
					children: products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `product-card${selected === product.title ? " product-card-selected" : ""}`,
						onClick: () => onSelect(product),
						"aria-pressed": selected === product.title,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "product-art",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductVisual, { product })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "product-copy",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: product.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: product.result }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: product.note })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "product-arrow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
							})
						]
					}, product.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "not-found",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Не нашли свой товар?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Укажите название — проверим категорию вручную." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "button button-ghost-dark",
						type: "button",
						onClick: () => onSelect({
							...products[0],
							title: ""
						}),
						children: ["Проверить другой товар ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
					})]
				})
			]
		})
	});
}
function Segments({ selected, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading split-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-label",
					children: "Схема работы"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Решение зависит не только от товара, но и от вашей роли" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Выберите сценарий — передадим его специалисту вместе с заявкой." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "segment-grid",
				children: segments.map(([id, title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: `segment-card${selected === title ? " segment-selected" : ""}`,
					type: "button",
					onClick: () => onSelect(title),
					"aria-pressed": selected === title,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: text }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: ["Выбрать ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})] })
					]
				}, id))
			})]
		})
	});
}
function AuditSection({ context }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section audit-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container audit-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "audit-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-label section-label-light",
						children: "14 точек контроля"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Проверяем товар до запуска оформления" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Вы получаете не абстрактную консультацию, а список проверенных параметров и следующий шаг." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "audit-items",
						children: auditItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), item] }, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "download-link",
						href: "/checklist-kosmetika.pdf",
						download: true,
						onClick: () => track("cosmetics_primary_cta_click", { source: "audit_checklist" }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pdf-badge",
								children: "PDF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Скачать чек-лист проверки" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Можно использовать до закупки товара" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadForm, {
				context: {
					...context,
					source: "audit"
				},
				title: "Получить разбор категории",
				compact: true
			})]
		})
	});
}
function Process({ onCta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "process",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading centered-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-label",
						children: "Понятный маршрут"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "От фотографии товара до готового документа" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "timeline",
					children: processSteps.map(([number, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "timeline-number",
							children: number
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
					] }, number))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "center-action",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "button",
						type: "button",
						onClick: () => onCta("process"),
						children: ["Получить план оформления ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
					})
				})
			]
		})
	});
}
function Quiz({ context, onContext }) {
	const [step, setStep] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [phone, setPhone] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [messenger, setMessenger] = (0, import_react.useState)("");
	const [consent, setConsent] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [message, setMessage] = (0, import_react.useState)("");
	const choose = (key, value) => {
		if (step === 0) track("cosmetics_quiz_start", { source: "quiz" });
		setAnswers({
			...answers,
			[key]: value
		});
		track("cosmetics_quiz_step_complete", {
			source: "quiz",
			step: step + 1,
			[key]: value
		});
		if (key === "product_category") onContext({
			product: value,
			source: "quiz"
		});
		if (key === "user_type") onContext({
			segment: value,
			source: "quiz"
		});
		setStep((valueStep) => valueStep + 1);
	};
	const submit = async (event) => {
		event.preventDefault();
		if (!isPhoneValid(phone)) {
			setStatus("error");
			setMessage("Введите телефон полностью: +7 и 10 цифр.");
			return;
		}
		if (!consent) {
			setStatus("error");
			setMessage("Подтвердите согласие на обработку данных.");
			return;
		}
		setStatus("loading");
		try {
			await sendLead({
				phone,
				name,
				messenger,
				source: "quiz",
				quiz: answers,
				selectedProduct: context.product,
				selectedSegment: context.segment,
				consent,
				pageUrl: window.location.href,
				referrer: document.referrer,
				utm: analyticsParams()
			});
			setStatus("success");
			setMessage("Ответы отправлены. Специалист проверит товар и свяжется с вами.");
			track("cosmetics_quiz_complete", {
				source: "quiz",
				product_category: answers.product_category,
				user_type: answers.user_type,
				production_country: answers.production_country,
				product_stage: answers.product_stage
			});
			track("cosmetics_form_success", { source: "quiz" });
		} catch (error) {
			setStatus("error");
			setMessage(error instanceof Error ? error.message : "Не удалось отправить ответы.");
			track("cosmetics_form_error", { source: "quiz" });
		}
	};
	const progress = (step + 1) / 5 * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section quiz-section",
		id: "quiz",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container quiz-shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "quiz-intro",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-label section-label-light",
						children: "Квиз · 2–3 минуты"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Узнайте, какая процедура может подойти товару" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Без автоматического «диагноза»: итог подтвердит специалист после идентификации." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "quiz-bonus",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Бонус после заявки" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Чек-лист этикетки и маркировки" })] })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "quiz-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "quiz-progress",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${progress}%` } })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "quiz-meta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Шаг ",
							Math.min(step + 1, 5),
							" из 5"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: step === 0 || status === "success",
							onClick: () => setStep((value) => Math.max(0, value - 1)),
							children: "Назад"
						})]
					}),
					step < 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "quiz-question",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: quizQuestions[step].title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "quiz-options",
							children: quizQuestions[step].options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => choose(quizQuestions[step].key, option),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
							}, option))
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "quiz-contact",
						onSubmit: submit,
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Куда отправить результат проверки?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Предварительно определим подходящую процедуру и свяжемся для проверки товара." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Телефон *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								inputMode: "tel",
								autoComplete: "tel",
								placeholder: "+7 (___) ___-__-__",
								value: phone,
								onChange: (event) => setPhone(formatPhone(event.target.value)),
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "form-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Имя" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									autoComplete: "name",
									value: name,
									onChange: (event) => setName(event.target.value)
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Мессенджер" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: messenger,
									onChange: (event) => setMessenger(event.target.value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Позвонить"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Telegram" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "WhatsApp" })
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "consent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: consent,
									onChange: (event) => setConsent(event.target.checked),
									required: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Согласен с ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: company.consentHref,
										children: "обработкой данных"
									}),
									"."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button button-wide",
								type: "submit",
								disabled: status === "loading" || status === "success",
								children: [
									status === "loading" ? "Отправляем…" : "Получить проверку",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `form-message form-message-${status}`,
								role: status === "error" ? "alert" : "status",
								children: message
							})
						]
					})
				]
			})]
		})
	});
}
function Marketplace({ onCta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "marketplaces",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container marketplace-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "marketplace-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "section-label",
							children: "Маркетплейс + маркировка"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Разрешительный документ — только часть запуска" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Для карточки и оборота товара нужно увязать документ, этикетку, EAC и применимость «Честного знака»." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button",
							type: "button",
							onClick: () => onCta("marketplace"),
							children: ["Проверить товар для площадки ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "marketplace-flow",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Документ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Определить обязательную процедуру" })] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
							"aria-hidden": "true",
							children: "→"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Этикетка" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Сверить состав, EAC и карточку" })] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
							"aria-hidden": "true",
							children: "→"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Маркировка" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Проверить коды и сценарий оборота" })] })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "date-note",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "01.07.2026" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Для маркированной косметики действует передача сведений о розничной продаже через ККТ и объёмно-сортовой учёт через ЭДО. Применимость зависит от кода и характеристик товара." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://markirovka.ru/knowledge/tovarnye-gruppy/kosmetika-bytovaya-himiya/sroki-i-etapy-markirovki-kosmeticheskoy-produktsii-bytovoy-khimii-i-tovarov-lichnoy-gigieny",
							target: "_blank",
							rel: "noreferrer",
							children: ["Источник: «Честный знак» ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
						})
					]
				})
			]
		})
	});
}
function Advantages() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section section-blush",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading centered-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-label",
					children: "Без абстрактных обещаний"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Что именно входит в сопровождение" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "advantage-grid",
				children: [
					["Сначала разбираем товар", "Не продаём процедуру до проверки категории."],
					["Фиксируем план до старта", "Что делаем, какие данные нужны и что будет результатом."],
					["Учитываем импорт", "Проверяем изготовителя, заявителя и схему поставки."],
					["Организуем испытания", "Если они нужны выбранной процедуре."],
					["Сверяем регистрацию", "Проверяем сведения готового документа в реестре."],
					["Помогаем с этикеткой", "Сопоставляем упаковку, документ и карточку товара."]
				].map(([title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
				] }, title))
			})]
		})
	});
}
function Faq() {
	const [openIndex, setOpenIndex] = (0, import_react.useState)(0);
	const toggle = (index) => {
		const next = openIndex === index ? null : index;
		setOpenIndex(next);
		if (next !== null) track("cosmetics_faq_open", {
			question_index: index + 1,
			question: faqItems[index][0]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "faq",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container faq-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "faq-heading",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-label",
						children: "Коротко о главном"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Вопросы перед запуском" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Если ситуация спорная, точное решение принимается после идентификации товара." })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "faq-list",
				children: faqItems.map(([question, answer], index) => {
					const isOpen = openIndex === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: isOpen ? "faq-open" : "",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": isOpen,
							"aria-controls": `faq-answer-${index}`,
							onClick: () => toggle(index),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: question }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
								"aria-hidden": "true",
								children: isOpen ? "−" : "+"
							})]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							id: `faq-answer-${index}`,
							className: "faq-answer",
							hidden: !isOpen,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: answer })
						})]
					}, question);
				})
			})]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "site-footer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container footer-main",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-brand",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brand brand-light",
						href: "#top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: "B"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: company.brand }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: company.descriptor })] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Определяем разрешительную процедуру после проверки конкретного товара." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Навигация" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#documents",
						children: "Какие документы нужны"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#products",
						children: "Категории товаров"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#process",
						children: "Как проходит оформление"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#faq",
						children: "FAQ"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Контакты" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: company.phoneHref,
						children: company.phoneDisplay
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${company.email}`,
						children: company.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: company.address })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Документы" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: company.privacyHref,
						children: "Политика конфиденциальности"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: company.consentHref,
						children: "Согласие на обработку данных"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/checklist-kosmetika.pdf",
						download: true,
						children: "Чек-лист проверки товара"
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container footer-bottom",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				company.legalName
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Информация на странице не является безусловным юридическим заключением. Процедура определяется после идентификации продукции." })]
		})]
	});
}
function LandingClient() {
	const [context, setContext] = (0, import_react.useState)({
		source: "hero",
		product: "",
		segment: ""
	});
	(0, import_react.useEffect)(() => {
		track("cosmetics_page_view");
	}, []);
	(0, import_react.useEffect)(() => {
		sessionStorage.setItem("cosmetics_lead_context", JSON.stringify(context));
	}, [context]);
	const updateContext = (next) => setContext((current) => ({
		...current,
		...next
	}));
	const scrollToLead = (source) => {
		updateContext({ source });
		track("cosmetics_primary_cta_click", {
			source,
			product_category: context.product,
			user_type: context.segment
		});
		document.getElementById("lead-form")?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	};
	const selectProduct = (product) => {
		updateContext({
			product: product.title,
			source: "product_card"
		});
		track("cosmetics_product_select", {
			source: "product_card",
			product_category: product.title
		});
		document.getElementById("lead-form")?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	};
	const selectSegment = (value) => {
		updateContext({ segment: value });
		track("cosmetics_product_select", {
			source: "segment",
			user_type: value
		});
	};
	const selectedProductLabel = (0, import_react.useMemo)(() => context.product || "товар не выбран", [context.product]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { onCta: () => scrollToLead("hero") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { onCta: scrollToLead }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "quick-capture",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container quick-capture-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "section-label",
							children: "Первый шаг — бесплатно"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Пришлите товар — вернёмся с понятным маршрутом" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Выбрано: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedProductLabel }),
							". Не нужно заранее разбираться в видах документов."
						] })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadForm, {
						id: "lead-form",
						context,
						title: "Проверить товар",
						compact: true
					}, `quick-${context.product}-${context.segment}`)]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentTypes, { onCta: scrollToLead }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskSection, { onCta: scrollToLead }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCategories, {
				selected: context.product,
				onSelect: selectProduct
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segments, {
				selected: context.segment,
				onSelect: selectSegment
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditSection, { context }, `audit-${context.product}-${context.segment}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Process, { onCta: scrollToLead }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {
				context,
				onContext: updateContext
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marketplace, { onCta: scrollToLead }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Advantages, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section final-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container final-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "final-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "section-label section-label-light",
								children: "До закупки или запуска"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Проверьте товар до того, как ошибка станет дорогой" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Отправьте название или состав. Специалист определит возможную процедуру и с чего начать." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "final-gifts",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), " Экспресс-разбор категории"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), " Чек-лист этикетки"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckIcon, {}), " Проверка применимости маркировки"] })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadForm, {
						context: {
							...context,
							source: "final_cta"
						},
						title: "Получить план запуска"
					}, `final-${context.product}-${context.segment}`)]
				})
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "mobile-sticky",
			type: "button",
			onClick: () => scrollToLead("mobile_sticky"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Бесплатно" }), "Проверить товар"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
		})
	] });
}
//#endregion
export { LandingClient as default };
