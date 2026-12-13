// 1. При наследовании публичный метод будет доступен, как внутри класса-наследника,
// так и клиенту, который работает с классом-наследником.
// Класс-наследник может переопределить метод класса родителя.
namespace FirstExample {
    class A {
        public publicMethod() {
            // do nothing
        }
        public overridePublicMethod() {
            // do nothing
        }
    }

    class B extends A {
        public override overridePublicMethod() {
            super.overridePublicMethod();
        }
    }

    const b: B = new B();
    b.publicMethod();
}

// 2. Публичный метод доступен в классе-наследнике и клиентам,
// переопределить его видимость класс-наследник не может.

// 3. TypeScript позволяет классу-наследнику сделать метод публичным,
// но только если исходно метод имеет видимость protected.
namespace ThirdExample {
    class A {
        protected method() {

        }
    }

    class B extends A {
        public method() {

        }
    }
}

// TypeScript не позволяет определить в классе-наследнике метод с таким же именем,
// как в родительском классе с модификатором private.
// Можно определить методы с модификатором protected - они будут недоступны внешнему клиенту.
namespace FourthExample {
    class A {
        protected method() {

        }
    }
    class B extends A {
        protected method() {

        }
    }
}
