const myFullName = (firstName: string, lastName: string = 'Ardiansyah'): string => {
    return `${firstName} ${lastName}`
}

console.log(myFullName('Faqih', 'Heisenberg'))