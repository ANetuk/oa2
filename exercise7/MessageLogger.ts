abstract class MessageLogger {
    abstract logMessage(): void;
}

class HelloLogger extends MessageLogger {
    logMessage() {
        console.log('Hello');
    }
}

class WorldLogger extends MessageLogger {
    logMessage() {
        console.log('World');
    }
}

const helloLogger = new HelloLogger();
const worldLogger = new WorldLogger();
// Функция принимает переменную класса MessageLogger, у которого объявлен абстрактный метод logMessage.
// При выполнении будет определён фактический класс и метод, который будет использоваться -
// В данном случае HelloLogger.logMessage или WorldLogger.logMessage
[helloLogger, worldLogger].forEach((l: MessageLogger) => {
    l.logMessage();
});
