<p align="center">
  <a href="https://marengenua.github.io/drakengard-3-ukrainian/">
    <img src="docs/social-banner.png" alt="Drakengard 3 — Українізатор для dod3-recomp" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://github.com/Marengenua/drakengard-3-ukrainian/releases/latest"><strong>Завантажити</strong></a>
  &nbsp;·&nbsp;
  <a href="https://marengenua.github.io/drakengard-3-ukrainian/">Сторінка проєкту</a>
  &nbsp;·&nbsp;
  <a href="#встановлення">Встановлення</a>
  &nbsp;·&nbsp;
  <a href="GLOSSARY.md">Глосарій</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Marengenua/drakengard-3-ukrainian/issues">Повідомити про помилку</a>
</p>

---

Неофіційна українська локалізація **Drakengard 3** для ПК-порту [`dod3-recomp`](https://github.com/soyjxck/dod3-recomp), зроблена з японського оригіналу `BLJM61043` (v1.04 + DLC). **Переклад виконано за допомогою ШІ та відредаговано людиною.**

Рекомендується грати з японським озвученням та модом **Undub** для DLC (*Canzah і Slow*, прототип 0.707 — повертає японське озвучення в DLC). Файлів самої гри в репозиторії немає — лише пакети модифікації.

---

### Що перекладено

| Частина | Вміст | Файл |
| :--- | :--- | :--- |
| Основна гра | Сюжет, діалоги, гілки A–D, меню, зброя, база даних, банери, шрифт *Bona Nova* й імена мовців | `Base.pkg` |
| Усі 6 DLC | Розділи Ван, Тоу, Трі, Фоу, Файв і Зеро + описи предметів | `DLC.pkg` |
| Трофеї | Усі 72 трофеї та 5 груп DLC (окремий файл, прогрес не скидається) | `TROPHY.TRP` |
| Лаунчер | Українська мова в самому `dod3-recomp` підтягується автоматично | Вбудовано |

---

### Скріншоти

| Головне меню | Хроніка сюжету |
| :---: | :---: |
| ![Головне меню українською](docs/screenshots/title-screen.jpg) | ![Хроніка сюжету українською](docs/screenshots/chapter-book.jpg) |

| Екран завантаження | Бій і діалог |
| :---: | :---: |
| ![Екран завантаження українською](docs/screenshots/loading-screen.jpg) | ![Бій і діалог українською](docs/screenshots/combat-dialogue.jpg) |

---

### Встановлення

1. Поставте гру (`BLUS31197` або `NPUB31251`) з оновленням `1.01` і DLC у [`dod3-recomp`](https://github.com/soyjxck/dod3-recomp). Рекомендується також японське озвучення та мод Undub для DLC.
2. **Якщо в лаунчері ще немає української:** скопіюйте [`launcher/uk.po`](launcher/uk.po) у теку `lang/` поруч із `dod3.exe` та оберіть українську в *Налаштування → Система → Мова лаунчера*.
3. Завантажте `Drakengard3_UKR_v1.0_Base.pkg` і `Drakengard3_UKR_v1.0_DLC.pkg` зі сторінки [Releases](https://github.com/Marengenua/drakengard-3-ukrainian/releases/latest). У лаунчері відкрийте **«Моди» → «Додати файли...»** й додайте обидва файли *(якщо оновлюєтесь — спершу видаліть старі пакети)*.
4. **Трофеї українською (за бажанням):** завантажте `TROPHY.TRP` із [Releases](https://github.com/Marengenua/drakengard-3-ukrainian/releases/latest) і замініть ним файл у теці `game\disc\PS3_GAME\TROPDIR\NPWR04682_00\` *(прогрес відкритих трофеїв не скидається)*.

Повний глосарій — у [`GLOSSARY.md`](GLOSSARY.md). Одруківки й баги пишіть в [Issues](https://github.com/Marengenua/drakengard-3-ukrainian/issues).

---

Переклад і збірка: **Marengen** · Порт: [`dod3-recomp`](https://github.com/soyjxck/dod3-recomp) (soyjxck) · Шрифт: *Bona Nova* (OFL).  
*Drakengard 3* © Square Enix / Access Games.

<details>
<summary>Контрольні суми файлів (SHA-256)</summary>

| Файл | Розмір | SHA-256 |
| :--- | :--- | :--- |
| `Drakengard3_UKR_v1.0_Base.pkg` | `749,7 МіБ` | `9460708694D77176E30664D0BD821DCF3ACC8301B24A68EF377B6FA66EA6F58E` |
| `Drakengard3_UKR_v1.0_DLC.pkg` | `101,3 МіБ` | `9416181DF118ACCFDFD32E10B555191E928B216B405D98807FB824BF00EAA437` |
| `TROPHY.TRP` | `4,9 МіБ` | `D7482967C76AEE5A89AAD060B6BA69C68477733F997B63F9BD0011DBE57DE129` |

</details>
