/* 
    string
    number
    boolean
    null
    undefined
*/

// if ("false") //true
// if ("") //false

console.log(typeof + "42"); // вывод в консоль, точку запятой обязятаельно

// операторы сравнения ==, ===
// == сравнения приведения чисел, если нужно сравнить строку с числом
// === всегда использовать ====

// литерал обьекта создания обьекта 1 способ
const person = {
    name: "John",
    secondName: "Doe",
    hobbies: ["reading", "baking"],
    address: {
        city: "Moscow",
        street: "Tverskaya"
    },
    greet: function() {
        console.log(`Hello, my name is ${this.name}`) 
    }
};

// 2 способ создания обьекта 
const maria = new Object();
maria.name = "Maria";
maria.address = {
        city: "Moscow",
        street: "Tverskaya"

    };
person.address[key]; // обращения к свойству обьекта 
// . []

Object.keys(person);
Object.values(person);
// 
// масивы это масивы в как питоне но в js

//разряженный масив
const arr = [1,,2]

// строки и даты
// строки в js не изменяемые премитивами, у строк нету встроеных штук изменения
// движки js может хранения строк через интернирования строк (погуглить)
// нижний и верхний регистр
// 3 вида строк 
// ''
// ""
// `${}` 

// обьект date представляет собой begin большая целочисленаня циферка
// обозначает time stanp  то есть какие то велике даты. 
// берет время из системы
// обьек date создается 
const now = new Date(); // можем засунуть iso строку
const date = new Date("2026-01-21T16:26:00Z"); // z utf время 
const date2 = new Date(2026, 0, 21, 16, 28, 0, 0); // год месяц день число секунды милисекунды
const date3 = new Date() // дата в js полная жопа 
// функция это обьект
const [a, setA] = useState();
console.log(a); // undefined
console.log(b); // error
console.log(c) // error
console.log(d) // error
function asd (args) {
    now
    var a = 12;
    let b = 12
//    int a = 12
//    const int& c = a; // без конста 

/*с констом */   const c = a; // const 
    a = 14 // меняем ту а которая верху на нижнию, и поулчается вместо 12 выведит 14
    console.log(c); //14
    const d = function() { // функциональное выражения 
        // всплывают ссылки, а не функуции
    };
    const cad = () => { // стрелочное функциональное выражения 
        // 
    };
}
asd.name = "dsa"; //идет изменения имени asd на dsa, в моменте меняется asd на dsa, но в коде остается asd
// dsa не ищет
asd(); // ищет
// можно получить имя через .name 
// что такое функциональное выражения, и чем оно отличаестя от 

// замыкания в js 
// лексическая область видимость
// функция всплывает не только ее названия а со всем ее окружением
// на этапе создании функции, в в8 анализирует тело функции
// 

