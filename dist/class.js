export class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    setName(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Admin extends User {
    phone;
    name;
    age;
    read = true;
    write = false;
    constructor(phone, name, age) {
        super(name, age);
        this.phone = phone;
        this.name = name;
        this.age = age;
    }
    getRole() {
        return {
            read: this.read,
            write: this.write
        };
    }
}
let admin = new Admin('0812435467128', 'Faqih', 24);
console.log(admin.getRole());
console.log(admin.getName());
console.log(admin.phone);
