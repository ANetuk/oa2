export {};

class Document {
    private documentNumber: string;
    private documentDate: Date;

    constructor(
        documentNumber: string,
        documentDate: Date
    ) {
        this.documentNumber = documentNumber;
        this.documentDate = documentDate
    }

    logContent() {
        console.log(
            `Документ №${this.documentNumber} от ${this.documentDate.toLocaleDateString('ru-RU')}`
        );
    }
}

class CashDocument extends Document {
    private amount: number;

    constructor(
        documentNumber: string,
        documentDate: Date,
        amount: number
    ) {
        super(documentNumber, documentDate);
        this.amount = amount;
    }

    logContent() {
        super.logContent();
        console.log(`На сумму ${this.amount} рублей`);
    }
}

class DocumentLogger {
    logDocument<T extends Document>(document: T) {
        document.logContent();
    }
}

// Полиморфный вызов
const document: Document = new CashDocument('01', new Date(), 100);
document.logContent();

// Ковариантный вызов
const cashDocument: CashDocument = new CashDocument('02', new Date(), 200);
const documentLogger = new DocumentLogger();
documentLogger.logDocument(cashDocument);
