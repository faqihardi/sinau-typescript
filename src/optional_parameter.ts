function optionalParameter(name: string, age?: number) {
    return `${name} ${age}`
}

console.log(optionalParameter('John'))
console.log(optionalParameter('John', 24))