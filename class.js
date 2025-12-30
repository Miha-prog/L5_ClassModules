export class CLS {

    constructor(title, priority, isDone) {
        this._title = title;
        this._priority = priority;
        this._isDone = isDone;
    }

    get title() {
        return this._title;
    }

    set title(value) {
        this._title = value;
    }

    get priority() {
        return this._priority;
    }

    set priority(value) {
        this._priority = value;
    }

    get isDone() {
        return this._isDone;
    }

    set isDone(value) {
        this._isDone = value;
    }

    finishTask() {
        this._isDone = true;
    }

    show() {
        console.log("Название задачи:", this._title);
        console.log("Приоритет:", this._priority);
        console.log("Выполнена:", this._isDone);
    }

    delete() {
        this._title = null;
        this._priority = null;
        this._isDone = null;
    }

    copy() {
        return this;
    }

    static clone(task) {
        return new Task(task._title, task._priority, task._isDone);
    }
}
