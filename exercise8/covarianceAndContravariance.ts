class List {}
class LinkedList extends List {
    next() {}
}

type Action<T> = (param: T) => void;
type ListAction = Action<List>;
type LinkedListAction = Action<LinkedList>;

let linkedListAction: LinkedListAction;
const listAction: ListAction = (list: List) => {};
/* Пример контравариантности - переменная типа LinkedListAction может принять значение типа ListAction */
linkedListAction = listAction;

class Animal {}
class Cat extends Animal {
    meow() {}
}

let animalArray: Array<Animal>;
const catArray: Array<Cat> = [];
/* Пример ковариантности - переменная типа Array<Animal> может принять значение типа Array<Cat> */
animalArray = catArray;

class AnimalFactory {
    createAnimal() {
        return new Animal();
    }
}

class CatFactory extends AnimalFactory {
    /* Пример ковариантности - CatFactory переопределяет createAnimal и возвращает не Animal, а Cat */
    createAnimal(): Cat {
        return new Cat();
    }
}
