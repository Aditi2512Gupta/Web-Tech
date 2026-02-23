// int? x;
// x = null;
import 'dart:io';
main() {
final time = DateTime.now();
print(time);


const abc = "abc";
print("Put some input: ");
var readLineSync = stdin.readLineSync();
print("The value is: " + readLineSync.toString());
}


// test();



// Write a class student with attributes name, roll no and department. 
// Create a constructor to create two objects in main() and print those whose name is "Ashish"

// class Student {
//   String name;
//   int rollNo;
//   String department;

//   Student(this.name, this.rollNo, this.department);
// }

// void main() {
//   Student s1 = Student("Ashish", 1, "CSE");
//   Student s2 = Student("Rahul", 2, "IT");

//   List<Student> students = [s1, s2];

//   for (var s in students) {
//     if (s.name == "Ashish") {
//       print("Name: ${s.name}, Roll No: ${s.rollNo}, Dept: ${s.department}");
//     }
//   }
// }