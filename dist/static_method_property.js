class Users {
    static firstName = 'John';
    static lastName = 'Done';
    static getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}
let firstName = Users.firstName;
let lastName = Users.lastName;
console.log(`first name: ${firstName}, last name: ${lastName}`);
let fullNameUser = Users.getFullName();
console.log(`full name: ${fullNameUser}`);
export {};
