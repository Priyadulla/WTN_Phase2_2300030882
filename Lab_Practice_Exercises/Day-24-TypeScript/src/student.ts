interface Printable{print():void}
class Person{constructor(public name:string){}}
class Student extends Person implements Printable{
  constructor(name:string,public marks:number){super(name);}
  print(){console.log(`${this.name}: ${this.marks} ${this.marks>=40?'Pass':'Fail'}`);}
}
const list:Student[]=[new Student('Asha',82),new Student('Ravi',35)];
for(const s of list) s.print();
