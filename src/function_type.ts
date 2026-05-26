function getFirstName(): string {
    return "Hello, my name is Faqih";
}

function getAge(): number {
    return 21;
}

function setFullName() {
    console.log("No return value");
}

setFullName();
console.log(getFirstName());
console.log(getAge())