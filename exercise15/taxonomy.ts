export {};

abstract class EnglishLevel {
    public abstract includeWord(word: string): boolean;
    public abstract includeTense(tense: string): boolean;
}

class ElementaryLevel extends EnglishLevel {
    public includeWord(word: string): boolean {
        return true;
    }
    public includeTense(tense: string): boolean {
        return true;
    }
}

class PreIntermediateLevel extends EnglishLevel {
    public includeWord(word: string): boolean {
        return true;
    }
    public includeTense(tense: string): boolean {
        return true;
    }
}

class Student {
    /*
    * Вместо определения текстового атрибута, который в дальнейшем придётся проверять в каждом методе,
    * определяется соответствующий тип, целиком включающий знания об уровне.
    * Методы класса Student просто вызывают нужные методы EnglishLevel.
    * */
    private englishLevel: EnglishLevel;
    private name: string;

    constructor(
        englishLevel: EnglishLevel,
        name: string
    ) {
        this.englishLevel = englishLevel;
        this.name = name;
    }

    public knowWord(word: string): boolean {
        return this.englishLevel.includeWord(word);
    }

    public knowTense(tense: string): boolean {
        return this.englishLevel.includeTense(tense);
    }
}
