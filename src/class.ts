export class User {
    public name: string;
    public age: number;

    constructor(name: string, age:number) {
        this.name = name;
        this.age = age;
    }

    setName(name: string): void {
        this.name = name;
    }

    getName(): string {
        return this.name;
    }
}

class Admin extends User {
    read: boolean = true;
    write: boolean = false;

    constructor(public phone:string, public name: string, public age: number) {
        super(name,age)
    }

    getRole(): {read: boolean, write: boolean} {
        return {
            read: this.read,
            write: this.write
        }
    }
}

let admin = new Admin('0812435467128','Faqih', 24)
console.log(admin.getRole())
console.log(admin.getName())
console.log(admin.phone)