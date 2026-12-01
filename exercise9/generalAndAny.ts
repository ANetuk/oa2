import {isDeepStrictEqual} from 'node:util';

abstract class General extends Object {
    copy(target: General): this {
        return Object.assign(target, this.clone());
    }

    private restorePrototypes(source: object, clone: object): void {
        Object.setPrototypeOf(clone, Object.getPrototypeOf(source));

        for (const key of Object.keys(source)) {
            const sourceValue = (source as Record<string, unknown>)[key];
            const cloneValue = (clone as Record<string, unknown>)[key];

            if (
                typeof sourceValue === 'object' && sourceValue !== null &&
                typeof cloneValue === 'object' && cloneValue !== null
            ) {
                this.restorePrototypes(sourceValue, cloneValue);
            }
        }
    }

    clone(): this {
        const cloned = structuredClone(this);
        this.restorePrototypes(this, cloned);
        return cloned;
    }

    equal(obj: General): boolean {
        return this === obj;
    }

    deepEqual(obj: General): boolean {
        return isDeepStrictEqual(this, obj);
    }

    protected abstract serializeData(): object;

    serialize(): string {
        return JSON.stringify({data: this.serializeData()});
    }

    static deserialize<T extends General>(
        this: {fromData(data: any): T},
        str: string,
    ): T {
        const {data} = JSON.parse(str);
        return this.fromData(data);
    }

    print(): void {
        console.log(this);
    }

    instanceof(constructor: Function): boolean {
        return this instanceof constructor;
    }

    instance(): Function {
        return this.constructor;
    }
}

abstract class Any extends General {}
