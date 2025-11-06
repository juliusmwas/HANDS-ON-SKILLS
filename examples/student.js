var StudentDetails = /** @class */ (function () {
    function StudentDetails(student) {
        this.student = student;
    }
    StudentDetails.prototype.displayInfo = function () {
        console.log("".concat(this.student.name, " is ").concat(this.student.age, " years old and in grade ").concat(this.student.grade, "."));
    };
    return StudentDetails;
}());
var student1 = new StudentDetails({ name: "Julius", age: 20, grade: "A" });
student1.displayInfo();
