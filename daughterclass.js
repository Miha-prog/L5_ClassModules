import { CLS } from "./class.js";

export class DCLS extends CLS {

    constructor(title, priority, isDone, projectName) {
        super(title, priority, isDone);
        this._projectName = projectName;
    }

    get projectName() {
        return this._projectName;
    }

    set projectName(value) {
        this._projectName = value;
    }

    show() {
        console.log("Название задачи:", this._title);
        console.log("Приоритет:", this._priority);
        console.log("Выполнена:", this._isDone);
        console.log("Проект:", this._projectName);
    }

    delete() {
        this._title = null;
        this._priority = null;
        this._isDone = null;
        this._projectName = null;
    }

    copy() {
        return this;
    }

    static clone(task) {
        return new DCLS(
            task._title,
            task._priority,
            task._isDone,
            task._projectName
        );
    }
}
