MODULES = [
  {
    "id": "intro",
    "title": "Введение в программирование",
    "icon": "🚀",
    "color": "#4dabf7",
    "description": "Что такое программирование и Python",
    "xp": 100,
    "lessons": [
      {
        "id": "intro-1",
        "title": "Что такое программирование?",
        "type": "theory",
        "xp": 20,
        "theory": """## Что такое программирование?

Программирование — это способ общаться с компьютером. Ты пишешь инструкции, компьютер их выполняет.

Представь: ты даёшь роботу инструкции как приготовить чай:
1. Налей воду в чайник
2. Включи чайник
3. Когда вода закипит — залей в кружку
4. Добавь чайный пакетик

Программа — это точно такой же список инструкций, только для компьютера.

## Почему Python?

- 🐍 Простой и читаемый синтаксис
- 💼 Используется в Google, Netflix, Instagram
- 🤖 Лучший язык для ML и AI
- 📊 Отлично для анализа данных
- 🌐 Веб-разработка, боты, автоматизация""",
        "example": '# Твоя первая программа на Python!\nprint("Привет, мир!")\nprint("Я изучаю Python!")',
        "task": {
          "description": "Напечатай своё имя и любимое число используя print()",
          "hint": 'Используй print() два раза. Например: print("Меня зовут Иван")',
          "starter": '# Напиши своё имя и любимое число\n',
          "validation": "print"
        }
      },
      {
        "id": "intro-2",
        "title": "print() — твой голос",
        "type": "practice",
        "xp": 30,
        "theory": """## Функция print()

`print()` — самая первая функция Python. Она выводит текст на экран.

```python
print("Любой текст в кавычках")
print(42)           # Числа без кавычек
print("Сумма:", 5+3) # Несколько значений
```

**Важно:** текст всегда в кавычках (одинарных ' или двойных ")""",
        "example": 'print("Python — это круто!")\nprint("2 + 2 =", 2 + 2)\nprint("---")\nprint("Конец!")',
        "task": {
          "description": "Создай визитку: напечатай имя, возраст, город и любимое занятие — каждое на новой строке",
          "hint": 'print("Имя: Алексей")\nprint("Возраст: 20")',
          "starter": '# Моя визитка\n# Имя:\n# Возраст:\n# Город:\n# Занятие:\n',
          "validation": "print"
        }
      }
    ]
  },
  {
    "id": "variables",
    "title": "Переменные",
    "icon": "📦",
    "color": "#69db7c",
    "description": "Хранение данных в переменных",
    "xp": 150,
    "lessons": [
      {
        "id": "var-1",
        "title": "Что такое переменная?",
        "type": "theory",
        "xp": 25,
        "theory": """## Переменные — коробочки для данных

Переменная — это именованное место в памяти компьютера, где хранятся данные.

Представь переменную как **коробку с этикеткой**:
- Этикетка = имя переменной
- Содержимое = значение

```python
name = "Алексей"    # В коробку "name" кладём "Алексей"
age = 25            # В коробку "age" кладём 25
```

**Правила имён:**
- Только буквы, цифры, `_`
- Не начинается с цифры
- Регистр важен: `Name ≠ name`""",
        "example": 'name = "Мария"\nage = 22\ncity = "Ташкент"\n\nprint("Привет, я", name)\nprint("Мне", age, "лет")\nprint("Живу в", city)',
        "task": {
          "description": "Создай переменные: имя своего питомца (или выдуманного), его возраст и цвет. Выведи всё через print()",
          "hint": 'pet_name = "Барсик"\npet_age = 3\npet_color = "рыжий"',
          "starter": '# Информация о питомце\n',
          "validation": "="
        }
      },
      {
        "id": "var-2",
        "title": "Операции с переменными",
        "type": "practice",
        "xp": 35,
        "theory": """## Что можно делать с переменными

Переменные можно изменять, складывать, использовать в вычислениях:

```python
x = 10
y = 3

print(x + y)   # 13 — сложение
print(x - y)   # 7  — вычитание
print(x * y)   # 30 — умножение
print(x / y)   # 3.33... — деление
print(x // y)  # 3  — целое деление
print(x % y)   # 1  — остаток от деления
print(x ** y)  # 1000 — степень

# Изменение переменной
score = 0
score = score + 10  # или score += 10
print(score)  # 10
```""",
        "example": 'price = 150\ncount = 3\ndiscount = 0.1\n\ntotal = price * count\nfinal = total - (total * discount)\nprint("Итого:", final, "сум")',
        "task": {
          "description": "Напиши калькулятор площади комнаты: создай переменные длина и ширина, посчитай площадь и выведи результат",
          "hint": 'length = 5\nwidth = 4\narea = length * width\nprint("Площадь:", area, "м²")',
          "starter": '# Калькулятор площади комнаты\n',
          "validation": "*"
        }
      }
    ]
  },
  {
    "id": "data-types",
    "title": "Типы данных",
    "icon": "🔢",
    "color": "#ffd43b",
    "description": "int, float, str, bool",
    "xp": 200,
    "lessons": [
      {
        "id": "types-1",
        "title": "Числа: int и float",
        "type": "theory",
        "xp": 30,
        "theory": """## Числовые типы

**int** — целые числа:
```python
age = 25
year = 2024
temperature = -10
```

**float** — числа с плавающей точкой (дробные):
```python
pi = 3.14159
price = 99.99
height = 1.75
```

**Преобразование типов:**
```python
x = int("42")     # строку → число
y = float("3.14") # строку → дробное
z = str(100)      # число → строку
```

**Полезные функции:**
```python
print(type(42))    # <class 'int'>
print(abs(-5))     # 5  — модуль числа
print(round(3.7))  # 4  — округление
print(max(1,5,3))  # 5  — максимум
print(min(1,5,3))  # 1  — минимум
```""",
        "example": 'radius = 5\npi = 3.14159\n\narea = pi * radius ** 2\ncircumference = 2 * pi * radius\n\nprint("Площадь круга:", round(area, 2))\nprint("Длина окружности:", round(circumference, 2))',
        "task": {
          "description": "Переведи температуру из Цельсия в Фаренгейт. Формула: F = C * 9/5 + 32. Попробуй с 0°C, 100°C и -40°C",
          "hint": 'celsius = 100\nfahrenheit = celsius * 9/5 + 32\nprint(celsius, "°C =", fahrenheit, "°F")',
          "starter": '# Конвертер температур\ncelsius = 100\n',
          "validation": "9/5"
        }
      },
      {
        "id": "types-2",
        "title": "Строки (str)",
        "type": "practice",
        "xp": 40,
        "theory": """## Работа со строками

Строки — это текст. Много полезных методов:

```python
s = "Привет, Python!"

print(len(s))           # 16 — длина
print(s.upper())        # ПРИВЕТ, PYTHON!
print(s.lower())        # привет, python!
print(s.replace("Python", "мир"))
print(s.split(", "))    # ['Привет', 'Python!']
print(s.startswith("Привет"))  # True

# f-строки — лучший способ вставить переменную
name = "Алексей"
age = 25
print(f"Меня зовут {name}, мне {age} лет")
print(f"Через 10 лет мне будет {age + 10}")
```""",
        "example": 'first = "Иван"\nlast = "Петров"\nage = 30\n\nfull_name = f"{first} {last}"\ngreeting = f"Привет, {full_name}! Тебе {age} лет."\nprint(greeting)\nprint(f"Заглавными: {full_name.upper()}")\nprint(f"Длина имени: {len(full_name)} символов")',
        "task": {
          "description": "Напиши программу которая создаёт красивый профиль пользователя с f-строками. Используй имя, город, профессию.",
          "hint": 'name = "Анна"\ncity = "Самарканд"\njob = "программист"\nprofile = f"👤 {name} | 📍 {city} | 💼 {job}"\nprint(profile)',
          "starter": '# Профиль пользователя\n',
          "validation": "f\""
        }
      },
      {
        "id": "types-3",
        "title": "Булевы значения (bool)",
        "type": "theory",
        "xp": 30,
        "theory": """## Логический тип bool

`True` или `False` — только два значения.

```python
is_adult = True
is_raining = False
has_ticket = True

# Операторы сравнения возвращают bool:
print(5 > 3)    # True
print(5 == 3)   # False (== равно, не =)
print(5 != 3)   # True (не равно)
print(10 >= 10) # True

# Логические операторы:
print(True and False)  # False
print(True or False)   # True
print(not True)        # False
```

**Что является False:**
- `False`, `0`, `""` (пустая строка), `[]` (пустой список), `None`

**Всё остальное — True!**""",
        "example": 'age = 20\nhas_id = True\n\ncan_enter = age >= 18 and has_id\nprint("Можно войти:", can_enter)\n\nscore = 85\npassed = score >= 60\nprint(f"Оценка: {score}, Сдал: {passed}")',
        "task": {
          "description": "Проверь несколько условий: число чётное? больше 100? делится на 7? Выведи результаты",
          "hint": 'number = 42\nprint("Чётное:", number % 2 == 0)\nprint("Больше 100:", number > 100)\nprint("Делится на 7:", number % 7 == 0)',
          "starter": 'number = 42\n',
          "validation": "=="
        }
      }
    ]
  },
  {
    "id": "conditions",
    "title": "Условия if/else",
    "icon": "🔀",
    "color": "#ff6b6b",
    "description": "Принятие решений в коде",
    "xp": 250,
    "lessons": [
      {
        "id": "if-1",
        "title": "if / else",
        "type": "theory",
        "xp": 35,
        "theory": """## Условный оператор if

```python
if условие:
    # выполнится если True
else:
    # выполнится если False
```

**Важно:** отступ (4 пробела) обязателен!

```python
temperature = 35

if temperature > 30:
    print("Жарко! Возьми воду")
else:
    print("Комфортная температура")
```

**Операторы сравнения:**
| Оператор | Значение |
|----------|----------|
| `==` | равно |
| `!=` | не равно |
| `>` | больше |
| `<` | меньше |
| `>=` | больше или равно |
| `<=` | меньше или равно |""",
        "example": 'score = 75\n\nif score >= 90:\n    grade = "Отлично"\nelse:\n    grade = "Хорошо"\n\nprint(f"Оценка {score} → {grade}")',
        "task": {
          "description": "Напиши программу: если число положительное — выводи 'Положительное', если отрицательное — 'Отрицательное', если 0 — 'Ноль'",
          "hint": 'number = -5\nif number > 0:\n    print("Положительное")\nelif number < 0:\n    print("Отрицательное")\nelse:\n    print("Ноль")',
          "starter": 'number = -5\n# Проверь знак числа\n',
          "validation": "if"
        }
      },
      {
        "id": "if-2",
        "title": "elif — несколько условий",
        "type": "practice",
        "xp": 45,
        "theory": """## elif — else if

Когда нужно проверить несколько условий:

```python
score = 78

if score >= 90:
    grade = "A — Отлично"
elif score >= 75:
    grade = "B — Хорошо"
elif score >= 60:
    grade = "C — Удовлетворительно"
else:
    grade = "F — Неудача"

print(grade)
```

**Логические операторы в условиях:**
```python
age = 20
income = 50000

if age >= 18 and income > 30000:
    print("Кредит одобрен")
elif age >= 18 or income > 100000:
    print("Возможно рассмотрим")
else:
    print("Отказано")
```""",
        "example": 'hour = 14  # 14:00\n\nif hour < 6:\n    greeting = "Доброй ночи"\nelif hour < 12:\n    greeting = "Доброе утро"\nelif hour < 18:\n    greeting = "Добрый день"\nelse:\n    greeting = "Добрый вечер"\n\nprint(greeting)',
        "task": {
          "description": "Создай систему скидок: до 1000 — нет скидки, 1000-5000 — 5%, 5000-10000 — 10%, свыше 10000 — 15%. Посчитай финальную цену.",
          "hint": 'price = 6000\nif price >= 10000:\n    discount = 0.15\nelif price >= 5000:\n    discount = 0.10\n...',
          "starter": 'price = 6000\n# Система скидок\n',
          "validation": "elif"
        }
      }
    ]
  },
  {
    "id": "loops",
    "title": "Циклы",
    "icon": "🔄",
    "color": "#cc5de8",
    "description": "for, while, range()",
    "xp": 300,
    "lessons": [
      {
        "id": "loop-1",
        "title": "Цикл for",
        "type": "theory",
        "xp": 40,
        "theory": """## Цикл for — повторяй действия

```python
for переменная in последовательность:
    # тело цикла
```

**С range():**
```python
for i in range(5):      # 0, 1, 2, 3, 4
    print(i)

for i in range(1, 6):   # 1, 2, 3, 4, 5
    print(i)

for i in range(0, 10, 2):  # 0, 2, 4, 6, 8
    print(i)
```

**По списку:**
```python
fruits = ["яблоко", "банан", "манго"]
for fruit in fruits:
    print(f"Я люблю {fruit}")

# С enumerate — индекс + значение
for i, fruit in enumerate(fruits):
    print(f"{i+1}. {fruit}")
```""",
        "example": '# Таблица умножения на 7\nfor i in range(1, 11):\n    result = 7 * i\n    print(f"7 × {i:2} = {result}")',
        "task": {
          "description": "Напечатай все чётные числа от 2 до 20. Потом посчитай их сумму.",
          "hint": 'total = 0\nfor i in range(2, 21, 2):\n    print(i)\n    total += i\nprint("Сумма:", total)',
          "starter": '# Чётные числа и их сумма\n',
          "validation": "range"
        }
      },
      {
        "id": "loop-2",
        "title": "Цикл while",
        "type": "practice",
        "xp": 45,
        "theory": """## while — пока условие True

```python
count = 0
while count < 5:
    print(f"Счёт: {count}")
    count += 1  # ВАЖНО: не забудь изменить условие!
```

**break — выход из цикла:**
```python
i = 0
while True:
    i += 1
    if i == 5:
        break
print(f"Остановились на {i}")
```

**continue — пропустить итерацию:**
```python
for i in range(10):
    if i % 2 == 0:
        continue  # пропускаем чётные
    print(i)  # печатаем только нечётные
```

⚠️ **Осторожно:** while без изменения условия → бесконечный цикл!""",
        "example": '# Обратный отсчёт\ncountdown = 5\nwhile countdown > 0:\n    print(f"До старта: {countdown}...")\n    countdown -= 1\nprint("🚀 СТАРТ!")',
        "task": {
          "description": "Симуляция банковского счёта: начни с 1000. Каждый месяц трать 150 и добавляй 200 (зарплата). Посчитай сколько месяцев нужно чтобы накопить 2000.",
          "hint": 'balance = 1000\nmonths = 0\nwhile balance < 2000:\n    balance -= 150\n    balance += 200\n    months += 1\nprint(f"Месяцев: {months}, Баланс: {balance}")',
          "starter": '# Симуляция накоплений\nbalance = 1000\nmonths = 0\n',
          "validation": "while"
        }
      }
    ]
  },
  {
    "id": "lists",
    "title": "Списки",
    "icon": "📋",
    "color": "#20c997",
    "description": "Коллекции данных и методы списков",
    "xp": 300,
    "lessons": [
      {
        "id": "list-1",
        "title": "Создание и доступ к спискам",
        "type": "theory",
        "xp": 40,
        "theory": """## Списки — упорядоченные коллекции

```python
fruits = ["яблоко", "банан", "манго", "киви"]

# Индексы начинаются с 0:
print(fruits[0])   # яблоко
print(fruits[-1])  # киви (последний)

# Срезы:
print(fruits[1:3]) # ['банан', 'манго']
print(fruits[:2])  # ['яблоко', 'банан']
print(fruits[2:])  # ['манго', 'киви']

# Длина:
print(len(fruits)) # 4
```

**Методы списков:**
```python
nums = [3, 1, 4, 1, 5]
nums.append(9)     # добавить в конец
nums.insert(0, 0)  # добавить по индексу
nums.remove(1)     # удалить первое вхождение
nums.pop()         # удалить последний
nums.sort()        # сортировка
nums.reverse()     # перевернуть
print(nums.count(1))  # посчитать вхождения
```""",
        "example": 'grades = [85, 92, 78, 95, 88, 72]\n\nprint(f"Оценок: {len(grades)}")\nprint(f"Максимум: {max(grades)}")\nprint(f"Минимум: {min(grades)}")\nprint(f"Среднее: {sum(grades)/len(grades):.1f}")\n\ngrades.sort(reverse=True)\nprint(f"По убыванию: {grades}")',
        "task": {
          "description": "Создай список из 5 городов. Добавь ещё один город, удали второй, отсортируй и выведи результат.",
          "hint": 'cities = ["Москва", "Ташкент", "Баку", "Алматы", "Минск"]\ncities.append("Бишкек")\ncities.pop(1)\ncities.sort()\nprint(cities)',
          "starter": '# Список городов\n',
          "validation": "append"
        }
      }
    ]
  },
  {
    "id": "functions",
    "title": "Функции",
    "icon": "⚙️",
    "color": "#ff922b",
    "description": "def, параметры, return, lambda",
    "xp": 400,
    "lessons": [
      {
        "id": "func-1",
        "title": "Создание функций",
        "type": "theory",
        "xp": 50,
        "theory": """## Функции — блоки переиспользуемого кода

```python
def имя_функции(параметры):
    \"\"\"Описание функции\"\"\"
    # тело функции
    return результат
```

**Простая функция:**
```python
def greet(name):
    return f"Привет, {name}!"

print(greet("Иван"))    # Привет, Иван!
print(greet("Мария"))   # Привет, Мария!
```

**Параметры по умолчанию:**
```python
def power(base, exp=2):
    return base ** exp

print(power(3))     # 9  (3²)
print(power(2, 10)) # 1024 (2¹⁰)
```

**Несколько значений return:**
```python
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([3, 1, 4, 1, 5, 9])
print(low, high)  # 1 9
```""",
        "example": 'def bmi(weight, height):\n    \"\"\"Рассчитать индекс массы тела\"\"\"\n    bmi_value = weight / (height ** 2)\n    if bmi_value < 18.5:\n        category = "Недостаточный вес"\n    elif bmi_value < 25:\n        category = "Норма"\n    elif bmi_value < 30:\n        category = "Избыточный вес"\n    else:\n        category = "Ожирение"\n    return bmi_value, category\n\nvalue, cat = bmi(70, 1.75)\nprint(f"ИМТ: {value:.1f} — {cat}")',
        "task": {
          "description": "Напиши функцию is_prime(n) которая проверяет является ли число простым. Проверь для чисел: 2, 7, 10, 13, 25",
          "hint": 'def is_prime(n):\n    if n < 2: return False\n    for i in range(2, int(n**0.5)+1):\n        if n % i == 0: return False\n    return True',
          "starter": 'def is_prime(n):\n    # Проверка на простое число\n    pass\n\n# Тестируем:\n',
          "validation": "def is_prime"
        }
      }
    ]
  },
  {
    "id": "oop",
    "title": "ООП",
    "icon": "🏗️",
    "color": "#845ef7",
    "description": "Классы, объекты, наследование",
    "xp": 500,
    "lessons": [
      {
        "id": "oop-1",
        "title": "Классы и объекты",
        "type": "theory",
        "xp": 60,
        "theory": """## Объектно-ориентированное программирование

Класс — это **шаблон** для создания объектов.

```python
class Dog:
    def __init__(self, name, breed):
        self.name = name
        self.breed = breed
        self.tricks = []
    
    def bark(self):
        return f"{self.name} говорит: Гав!"
    
    def learn_trick(self, trick):
        self.tricks.append(trick)
        return f"{self.name} выучил: {trick}"
    
    def show_tricks(self):
        if self.tricks:
            return f"Трюки {self.name}: {', '.join(self.tricks)}"
        return f"{self.name} не знает трюков"

# Создаём объекты:
rex = Dog("Рекс", "Овчарка")
buddy = Dog("Бадди", "Лабрадор")

print(rex.bark())
rex.learn_trick("Сидеть")
rex.learn_trick("Лежать")
print(rex.show_tricks())
```""",
        "example": 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.history = []\n    \n    def deposit(self, amount):\n        self.balance += amount\n        self.history.append(f"+{amount}")\n    \n    def withdraw(self, amount):\n        if amount > self.balance:\n            return "Недостаточно средств"\n        self.balance -= amount\n        self.history.append(f"-{amount}")\n        return f"Выдано {amount}"\n    \n    def statement(self):\n        return f"{self.owner}: {self.balance} | История: {self.history}"\n\nacc = BankAccount("Иван", 1000)\nacc.deposit(500)\nprint(acc.withdraw(200))\nprint(acc.statement())',
        "task": {
          "description": "Создай класс Student с атрибутами: имя, оценки (список). Добавь методы: add_grade(), average(), is_passing() (среднее >= 60)",
          "hint": 'class Student:\n    def __init__(self, name):\n        self.name = name\n        self.grades = []\n    def add_grade(self, g): self.grades.append(g)\n    def average(self): return sum(self.grades)/len(self.grades)',
          "starter": 'class Student:\n    def __init__(self, name):\n        pass\n\n# Тест:\n',
          "validation": "class Student"
        }
      }
    ]
  }
]
