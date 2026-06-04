console.log("--- Завдання 1 ---");

const myString = "JavaScript";
const myNumber = 42;
const myBoolean = true;
const myNull = null;
const myUndefined = undefined;
const mySymbol = Symbol("id");
const myBigInt = 12345678901234567890n;

console.log(`String: ${myString}, type: ${typeof myString}`);
console.log(`Number: ${myNumber}, type: ${typeof myNumber}`);
console.log(`Boolean: ${myBoolean}, type: ${typeof myBoolean}`);
console.log(`Null: ${myNull}, type: ${typeof myNull}`);
console.log(`Undefined: ${myUndefined}, type: ${typeof myUndefined}`);
console.log(`Symbol: ${mySymbol.toString()}, type: ${typeof mySymbol}`);
console.log(`BigInt: ${myBigInt}, type: ${typeof myBigInt}`);

console.log("String() перетворення:", String(100), String(false));
console.log("Number() перетворення:", Number("123"), Number(""), Number(true), Number(null), Number(undefined));
console.log("Boolean() falsy:", Boolean(0), Boolean(""), Boolean(null), Boolean(undefined), Boolean(NaN));
console.log("Boolean() truthy:", Boolean(1), Boolean("hello"), Boolean({}));

const studentName = "Олена";
const age = 20;
const university = "КПІ";
console.log(`Студент: ${studentName}, вік: ${age}, університет: ${university}`);

console.log("== vs ===");
console.log("5 == '5':", 5 == '5'); 
console.log("5 === '5':", 5 === '5');
console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);

console.log("\n--- Завдання 2 ---");

function getGrade(score) {
    if (typeof score !== 'number' || score < 0 || score > 100 || isNaN(score)) {
        return "невалідний бал";
    } else if (score <= 59) {
        return "незадовільно";
    } else if (score <= 74) {
        return "задовільно";
    } else if (score <= 89) {
        return "добре";
    } else {
        return "відмінно";
    }
}
console.log("getGrade(85):", getGrade(85));
console.log("getGrade(150):", getGrade(150));

function getSeasonUA(month) {
    switch (month) {
        case 12: case 1: case 2: return "Зима";
        case 3: case 4: case 5: return "Весна";
        case 6: case 7: case 8: return "Літо";
        case 9: case 10: case 11: return "Осінь";
        default: return "Невідомий місяць";
    }
}
console.log("getSeasonUA(4):", getSeasonUA(4));

const studentAge = 19;
const status = studentAge >= 18 ? "повнолітній" : "неповнолітній";
console.log(`Вік ${studentAge}: статус ${status}`);


console.log("\n--- Завдання 3 ---");

const students = [
    { name: "Олена Коваленко", grade: 87, courses: ["JavaScript", "HTML", "CSS"] },
    { name: "Іван Петренко", grade: 55, courses: ["Python", "Math"] },
    { name: "Марія Ткач", grade: 92, courses: ["JavaScript", "React"] },
    { name: "Сергій Мельник", grade: 78, courses: ["C++", "Physics"] },
    { name: "Анна Бойко", grade: 95, courses: ["UI/UX", "HTML", "CSS"] },
    { name: "Дмитро Шевченко", grade: 65, courses: ["JavaScript", "Node.js"] }
];

students.push({ name: "Новий Студент", grade: 80, courses: ["Java"] });
students.pop();
students.splice(2, 1);
students.splice(1, 0, { name: "Вставлений Студент", grade: 88, courses: ["Design"] });
console.log("Масив після модифікацій:", students);

const topStudent = students.find(student => student.grade > 90);
console.log("Перший студент > 90:", topStudent);

const jsStudents = students.filter(student => student.courses.includes("JavaScript"));
console.log("Студенти, що вивчають JavaScript:", jsStudents);

const totalScore = students.reduce((acc, student) => acc + student.grade, 0);
const avgScore = totalScore / students.length;
console.log("Середня оцінка студентів:", avgScore.toFixed(2));

console.log("\n--- Завдання 4 ---");

function calcAreaDecl(w, h) { return w * h; }
const calcAreaExpr = function(w, h) { return w * h; };
const calcAreaArrow = (w, h) => w * h;

console.log("Площа (Declaration):", calcAreaDecl(5, 4));
console.log("Площа (Arrow):", calcAreaArrow(5, 4));

function createCounter() {
    let count = 0;
    return {
        increment: () => ++count,
        decrement: () => --count,
        getValue: () => count
    };
}
const counter = createCounter();
counter.increment();
counter.increment();
counter.decrement();
console.log("Значення лічильника:", counter.getValue());

function createUser(name, role = "student", isActive = true) {
    return { name, role, isActive };
}
console.log("Створення користувача:", createUser("Олег"));

const sumNumbers = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);
console.log("Сума чисел:", sumNumbers(10, 20, 30, 40));

function printStudentInfo({ name, grade, courses }) {
    console.log(`${name} має оцінку ${grade}. Курси: ${courses.join(", ")}`);
}
printStudentInfo(students[0]);


console.log("\n--- Завдання 5 ---");

const studentProfile = {
    firstName: "Максим",
    lastName: "Козак",
    age: 21,
    university: "ЛНУ",
    grades: { math: 85, physics: 92, programming: 98 },
    isActive: true,
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    getAverageGrade() {
        const scores = Object.values(this.grades);
        const total = scores.reduce((sum, score) => sum + score, 0);
        return total / scores.length;
    }
};
console.log("Повне ім'я:", studentProfile.getFullName());
console.log("Середній бал:", studentProfile.getAverageGrade());

console.log("Університет (крапка):", studentProfile.university);
const propName = "age";
console.log("Вік (дужки, динамічний ключ):", studentProfile[propName]);

console.log("Ключі:", Object.keys(studentProfile));
console.log("Значення (фрагмент):", Object.values(studentProfile.grades));
console.log("Записи (Entries):", Object.entries(studentProfile.grades));

const studentCopy = { ...studentProfile };
studentCopy.firstName = "Олексій";
console.log("Оригінал (firstName):", studentProfile.firstName);
console.log("Копія (firstName):", studentCopy.firstName);

const labScore = studentProfile.grades?.lab;
const mentorName = studentProfile.mentor?.name ?? "Не призначено";
console.log("Оцінка за лабу (якої немає):", labScore);
console.log("Ім'я ментора:", mentorName);


console.log("\n--- Завдання 6 ---");

const products = [
    { name: "Ноутбук", price: 25000, category: "electronics", inStock: true, quantity: 5 },
    { name: "Мишка", price: 800, category: "electronics", inStock: false, quantity: 0 },
    { name: "Книга JS", price: 400, category: "books", inStock: true, quantity: 15 },
    { name: "Клавіатура", price: 1500, category: "electronics", inStock: true, quantity: 10 },
    { name: "Стіл", price: 5000, category: "furniture", inStock: true, quantity: 2 },
    { name: "Крісло", price: 3500, category: "furniture", inStock: false, quantity: 0 },
    { name: "Монітор", price: 8000, category: "electronics", inStock: true, quantity: 3 },
    { name: "Зошит", price: 50, category: "books", inStock: true, quantity: 100 }
];

const totalStockValue = products
    .filter(p => p.inStock)
    .map(p => p.price * p.quantity)
    .reduce((sum, val) => sum + val, 0);
console.log("Загальна вартість товарів у наявності:", totalStockValue);

const sortedElectronics = products
    .filter(p => p.category === "electronics")
    .sort((a, b) => a.price - b.price)
    .map(p => p.name);
console.log("Відсортована електроніка:", sortedElectronics);

const categoryCount = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
}, {});
console.log("Кількість товарів за категоріями:", categoryCount);

const studentsSortedByGrade = [...students].sort((a, b) => b.grade - a.grade);
const studentsSortedByName = [...students].sort((a, b) => a.name.localeCompare(b.name));
console.log("Студенти за оцінкою (спадання):", studentsSortedByGrade.map(s => s.grade));
console.log("Студенти за ім'ям (алфавіт):", studentsSortedByName.map(s => s.name));

console.log("\n--- Завдання 7 ---");

function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
console.log("capitalize('javaScript'):", capitalize("javaScript"));

function countWords(str) {
    return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}
console.log("countWords('JavaScript це круто'):", countWords("JavaScript це круто"));
console.log("countWords('   пробіли між словами   '):", countWords("   пробіли між словами   "));

function truncate(str, maxLength) {
    if (str.length > maxLength) {
        return str.slice(0, maxLength) + "...";
    }
    return str;
}
console.log("truncate('Це довгий текст для прикладу', 15):", truncate("Це довгий текст для прикладу", 15));
console.log("truncate('Короткий', 20):", truncate("Короткий", 20));

function isValidEmail(email) {
    const atIndex = email.indexOf('@');
    const lastAt = email.lastIndexOf('@');
    const lastDot = email.lastIndexOf('.');

    if (!email.includes('@') || atIndex !== lastAt) return false;

    if (atIndex < 1) return false;
    
    if (lastDot <= atIndex + 1) return false;

    if (email.length - lastDot <= 2) return false;

    return true;
}
console.log("isValidEmail('user@example.com'):", isValidEmail("user@example.com"));
console.log("isValidEmail('invalid-email'):", isValidEmail("invalid-email"));
console.log("isValidEmail('@example.com'):", isValidEmail("@example.com"));
console.log("isValidEmail('user@.com'):", isValidEmail("user@.com"));