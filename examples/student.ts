interface Student {
  name: string;
  age: number;
  grade: string;
}

class StudentDetails {
  student: Student;

  constructor(student: Student) {
    this.student = student;
  }

  displayInfo() {
    console.log(`${this.student.name} is ${this.student.age} years old and in grade ${this.student.grade}.`);
  }
}

const student1 = new StudentDetails({ name: "Julius", age: 20, grade: "A" });
student1.displayInfo();
