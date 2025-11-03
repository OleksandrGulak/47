# 🧾 Форма з Formik + Yup

Цей проєкт демонструє створення веб-форми з валідацією даних за допомогою бібліотек **Formik** та **Yup** у React. Форма містить три поля: ім’я, email та пароль, і реалізує перевірку введених даних з відображенням повідомлень про помилки.

---

## 🛠️ Технології

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Formik](https://formik.org/)
- [Yup](https://github.com/jquense/yup)

---

## 📦 Встановлення

# Створення проєкту
npm create vite@latest my-react-app -- --template react
cd my-react-app

# Встановлення залежностей
npm install
npm install formik yup

## 📁 Структура проєкту
```
my-react-app/
├── src/
│   ├── components/
│   │   └── Form.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── README.md
└── ...
```


## 🧩 Особливості форми
- 📌 Три поля: ім’я, email, пароль
- ✅ Валідація з Yup:
- Ім’я — обов’язкове
- Email — формат перевіряється
- Пароль — мінімум 6 символів
- ❗ Повідомлення про помилки під кожним полем
- 🎯 Центрування форми на сторінці
- 📤 Обробка подій onSubmit — логування даних у консоль

## 🧪 Запуск проєкту
npm run dev


Відкрий http://localhost:5173 у браузері.