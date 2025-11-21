const student = {
    name: "Ivan",
    age: 21,
    skills: ["js", "css"]
};

const { name, age } = student;
console.log(name);
console.log(age);

const { skills: [js, css] } = student;
console.log(js);
console.log(css);

function printStudent({ name, age }) {
    console.log(`Student ${name}, age ${age}`);
}

printStudent(student);


function sumAndMultiply(multiplier, ...numbers) {
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    return multiplier * sum;
}

console.log(sumAndMultiply(2, 1, 2, 3));
console.log(sumAndMultiply(3, 5, 10));
console.log(sumAndMultiply(10, 1, 2, 3, 4));


const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const combined = [
    ...arraySecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird
];

console.log(combined);