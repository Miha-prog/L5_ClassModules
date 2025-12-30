import { DCLS } from "./daughterclass.js";

const task1 = new DCLS("Сделать ЛР", 1, false, "JS");
const task2 = new DCLS("Подготовиться к ОКР", 2, true, "Учёба");

task1.show();
console.log("----");
task2.show();
