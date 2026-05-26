function identity<T>(value: T): T {
    return value;
}

const result = identity<number>(123);
console.log(result)

const result2 = identity<string>("Hello")
console.log(result2)