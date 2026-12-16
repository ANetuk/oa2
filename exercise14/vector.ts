export {};

const never: never = null as never;

abstract class Any<T> {
    public abstract add(addend: T): T | never;
}

class Integer extends Any<Integer> {
    private i: number;

    constructor(i: number) {
        super();
        this.i = i;
    }

    public getValue() {
        return this.i;
    }

    public add(addend: Integer): Integer {
        return new Integer(this.getValue() + addend.getValue());
    }
}

class Vector<T extends Any<T>> extends Any<Vector<T>> {
    private array: Array<T>;

    constructor(array: Array<T> = []) {
        super();
        this.array = array;
    }

    public getLength() {
        return this.array.length;
    }

    public getItem(index: number): T | never {
        return this.array[index];
    }

    public add(addend: Vector<T>): Vector<T> | never {
        if (this.getLength() !== addend.getLength()) {
            return never;
        }
        const result: Array<T> = [];
        for (let i = 0; i < this.getLength(); i++) {
            const thisItem = this.getItem(i);
            const addendItem = addend.getItem(i);
            result[i] = thisItem.add(addendItem);
        }
        return new Vector(result);
    }
}

const vectorA = new Vector([new Vector([new Vector([new Integer(1)])])]);
const vectorB = new Vector([new Vector([new Vector([new Integer(2)])])]);
const vectorC = vectorA.add(vectorB);
console.dir(vectorC, {depth: null});
