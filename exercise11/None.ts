// В TypeScript нет привычного множественного наследования,
// однако класс может реализовывать несколько интерфейсов, в том числе классов.
// Таким образом можно создать класс None, однако придётся задать реализацию методов всех родительских классов.
abstract class General extends Object {}

abstract class Any extends General {}

class AppEntityA extends Any {
    methodA() {}
}

class AppEntityB extends Any {
    methodB() {}
}

class None implements AppEntityA, AppEntityB {
    methodA(): void {
        throw new Error('Method not implemented.');
    }
    methodB(): void {
        throw new Error('Method not implemented.');
    }
}

const none: None = new None();

const appEntityA: AppEntityA = none;

// В TypeScript есть тип похожий на None - never.
// Он так же замыкает иерархию снизу.
const never: never = null as never;
const appEntityB: AppEntityB = never;
