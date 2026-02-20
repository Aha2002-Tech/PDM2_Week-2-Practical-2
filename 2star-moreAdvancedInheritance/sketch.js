function setup() {
    createCanvas(0, 0);

    // Test your code by creating objects, calling their methods, and printing the output to the console
    const brian = new Animal("Brian", 95, 10);
    console.log(brian.call());

    const pete = new FurryAnimal("Peter", 50, 3, color(255, 0, 0));
    console.log(pete.call());
    let par = new parrot("bob", "sqyawk!")
     console.log(par.speak());
}

/**
 * Represents an Animal
 */
class Animal {
    #name;
    #healthLevel;
    #age;
    #posX;
    #posY;

    /**
     * Creates a new Animal
     * @param {string} name 
     * @param {number} health A number between 0 and 100
     * @param {number} age 
     */
    constructor(name, health, age) {
        this.#name = name;
        this.#healthLevel = health;
        this.#age = age;
        // This line uses JavaScript methods in place of p5.js round() and random()
        this.#posX = Math.round(Math.random() * 600);
        this.#posY = Math.round(Math.random() * 500);
    }

    /**
     * Gets the animal's x coordinate
     * @returns {number}
     */
    getX() {
        return this.#posX;
    }

    /**
     * Gets the animal's y coordinate
     * @returns {number}
     */
    getY() {
        return this.#posY;
    }

    getName(){
        return this.#name
    }

    /**
     * Returns the animal's health level.
     * @returns {number}
     */
    getHealthLevel() {
        return this.#healthLevel;
    }

    /**
     * Decreases the animal's health. The health level cannot fall below 0.
     */
    decreaseHealth() {
        this.#healthLevel = Math.max(0, this.#healthLevel - 1);
    }

    /**
     * Gets the animal's age
     * @returns {number}
     */
    getAge() {
        return this.#age;
    }

    /**
     * Returns a message from the animal
     * @returns {string}
     */
    call() {
        return `Hello, my name is ${this.#name}`;
    }

    /**
     * Move the animal to the given x position
     * @param {number} newPosX The new x position
     */
    moveX(newPosX) {
        this.#posX = newPosX;
    }

    /**
     * Move the animal to the given y position
     * @param {number} newPosY The new y position
     */
    moveY(newPosY) {
        this.#posY = newPosY;
    }

    // Helper for subclasses to reduce health by custom amounts
    _reduceHealthByAmount(amount) {
        this.#healthLevel = Math.max(0, this.#healthLevel - amount);
    }
}

/**
 * Task 1: Bird Subclass
 */
class Bird extends Animal {
    #beakType;

    constructor(name, health, beakType) {
        super(name, health, 0); // Pass name and health to Animal, age default 0
        this.#beakType = beakType;
    }

    getBeakType() {
        return this.#beakType;
    }

    decreaseHealth() {
        // Use the helper because #healthLevel is private to Animal
        this._reduceHealthByAmount(5);
       
    }
}
class parrot extends Bird {
    phrase;
    
    constructor(name, phrase) {
    super(name);
    this.phrase = phrase;
    }

    speak(){
        return `${this.getName()}`;
    }


}

/**
 * A subclass representing animals with fur
 */
class FurryAnimal extends Animal {
    #furColour;

    constructor(name, health, age, colour) {
        super(name, health, age);
        this.#furColour = colour;
    }

    /**
     * Gets the animal's fur colour.
     * @returns {Color}
     */
    getFurColour() {
        return this.#furColour;
    }
}

/**
 * Task 2: Cat Subclass
 */
class Cat extends FurryAnimal {
    constructor(name, health, age, colour) {
        super(name, health, age, colour);
    }

    jumpAt(bird) {
        // Move cat to bird's location
        this.moveX(bird.getX());
        this.moveY(bird.getY());
        // Decrease bird's health
        bird.decreaseHealth();
    }

    // Override call for cats
    call() {
        return "meow";
    }
}

/**
 * Task 2: Dog Subclass
 */
class Dog extends FurryAnimal {
    constructor(name, health, age, colour) {
        super(name, health, age, colour);
    }

    barkAt(cat) {
        // Calculate distance between dog and cat
        const distance = Math.sqrt(
            Math.pow(cat.getX() - this.getX(), 2) + 
            Math.pow(cat.getY() - this.getY(), 2)
        );

        // If distance is less than 50
        if (distance < 50) {
            
        }
        
    }
}