//object

let person={
name:"manya",
age:19,
favcolor:"black",
isteacher:true
}

console.log(person)
console.log(person.age);
console.log(person[favcolor]);
// advance topic->method

let marks={
    dbms:70;
    web:80;
    phyton:50,
    details:function info(){
        let total="$(this.dbms}"
        return('my total marks is $(total)')
    }
}