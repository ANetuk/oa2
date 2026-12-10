export {};

const never: never = null as never;

abstract class General extends Object {
    static assignmentAttempt<T extends General>(
        this: new (...args: unknown[]) => T,
        source: General
    ): T | never {
        return source instanceof this ? source : never;
    }
}

abstract class Any extends General {}

class AppEntity extends Any {}

const generalEntity: General = new AppEntity();
const appEntity = AppEntity.assignmentAttempt(generalEntity);
