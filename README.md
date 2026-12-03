# КР №5. VinylShop — SPA интернет-магазина (react)

Савченко Андрей Павлович, ЭФБО-08-25.

Магазин пластинок и аксессуаров продолжает [VinylShop из КР №4](https://github.com/0xHori/kr4-js-shop).
В проект перенесены восемь позиций, обложки, скидки и статусы наличия.

## Запуск

Выполните `npm ci` и `npm run dev`. Для проверки production-сборки используйте
`npm run build` и `npm run preview`. Поддерживается Node.js 20.19+ в ветке 20 или 22.12+.

## Этапы
- №19. React/Vite, Header, ProductList и ProductCard. Список выводится по данным через map, props и key.
- №20. Контролируемый поиск, фильтр, сортировка, счётчик добавлений и пустой результат в CatalogPage.
- №21. OrderPage и FormField, контролируемые поля, валидация, черновик заявки и счётчик в localStorage через useEffect.
- №22. BrowserRouter и маршруты `/`, `/catalog`, `/catalog/:productId`, `/cart`, `/order`, `*`. При размещении SPA настройте возврат index.html для маршрутов.
- №23. Каталог и карточка получают public/products.json через productsApi.js и useEffect. HTTP-ошибки, повтор, AbortController и отсутствующий ID обработаны отдельно.
- №24. ThemeProvider, CssBaseline и Material UI для шапки, карточек, фильтров и формы. Ошибки полей видны через error/helperText, загрузка показывает Skeleton.
