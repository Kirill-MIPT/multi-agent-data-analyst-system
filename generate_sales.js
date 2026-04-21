const fs = require('fs');
const path = require('path');

const products = [
  ['Ноутбук', 'Электроника', 55000, 95000],
  ['Смартфон', 'Электроника', 25000, 75000],
  ['Планшет', 'Электроника', 20000, 60000],
  ['Монитор', 'Электроника', 15000, 45000],
  ['Наушники', 'Электроника', 3000, 15000],
  ['Клавиатура', 'Электроника', 2000, 8000],
  ['Мышь', 'Электроника', 1000, 5000],
  ['Принтер', 'Оргтехника', 8000, 25000],
  ['Сканер', 'Оргтехника', 5000, 18000],
  ['Проектор', 'Оргтехника', 30000, 80000],
  ['Кресло офисное', 'Мебель', 10000, 35000],
  ['Стол рабочий', 'Мебель', 15000, 40000],
  ['Шкаф', 'Мебель', 20000, 60000],
  ['Тумба', 'Мебель', 5000, 15000],
  ['Диван офисный', 'Мебель', 30000, 80000],
];

const regions = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Ростов-на-Дону', 'Уфа', 'Красноярск', 'Пермь', 'Воронеж'];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(start, end) {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return d.toISOString().split('T')[0];
}

const startDate = new Date('2024-01-01');
const endDate = new Date('2026-03-31');

let lines = [];
for (let i = 11; i <= 10010; i++) {
  const [product, category, minPrice, maxPrice] = products[randomInt(0, products.length - 1)];
  const qty = randomInt(1, 30);
  const price = randomInt(minPrice, maxPrice);
  const revenue = qty * price;
  const region = regions[randomInt(0, regions.length - 1)];
  const date = randomDate(startDate, endDate);
  lines.push(`${i}\t${date}\t${product}\t${category}\t${qty}\t${price}\t${revenue}\t${region}`);
}

const filePath = path.join(__dirname, 'sales_analytics.txt');
fs.appendFileSync(filePath, '\n' + lines.join('\n'), 'utf8');
console.log(`Added ${lines.length} rows. Done.`);
