class Users {
    static firstName: string = 'John';
    static lastName: string = 'Done';

    static getFullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}

let firstName = Users.firstName;
let lastName = Users.lastName;
console.log(`first name: ${firstName}, last name: ${lastName}`)
let fullNameUser = Users.getFullName();
console.log(`full name: ${fullNameUser}`);