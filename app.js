class Person {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }
  
    displayInfo() {
      return `Name: ${this.name}, Age: ${this.age}`;
    }
  
    introduce() {
      return `Hello, I'm ${this.name} and I'm ${this.age} years old.`;
    }
  
    getRole() {
      return "Person";
    }
  }
  
  class Student extends Person {
    constructor(name, age, grade, course) {
      super(name, age);
      this.grade = grade;
      this.course = course;
    }
  
    displayInfo() {
      return `${super.displayInfo()}, Grade: ${this.grade}, Course: ${this.course}`;
    }
  
    introduce() {
      return `${super.introduce()} I'm a student in grade ${this.grade}, studying ${this.course}.`;
    }
  
    getRole() {
      return "Student";
    }
  
    study() {
      return `${this.name} is studying ${this.course}.`;
    }
  
    getAcademicInfo() {
      return `Academic Details - Grade: ${this.grade}, Course: ${this.course}`;
    }
  }
  
  class Teacher extends Person {
    constructor(name, age, subject, department, yearsOfExperience = 0) {
      super(name, age);
      this.subject = subject;
      this.department = department;
      this.yearsOfExperience = yearsOfExperience;
    }
  
    displayInfo() {
      return `${super.displayInfo()}, Subject: ${this.subject}, Department: ${this.department}, Experience: ${this.yearsOfExperience} years`;
    }
  
    introduce() {
      return `${super.introduce()} I'm a teacher in the ${this.department} department, teaching ${this.subject}.`;
    }
  
    getRole() {
      return "Teacher";
    }
  
    teach() {
      return `${this.name} is teaching ${this.subject}.`;
    }
  
    getProfessionalInfo() {
      return `Professional Details - Subject: ${this.subject}, Department: ${this.department}, Experience: ${this.yearsOfExperience} years`;
    }
  
    assignGrade(student, grade) {
      return `${this.name} assigned grade ${grade} to ${student.name} in ${this.subject}.`;
    }
  }
  
  console.log("=== PERSON CLASS HIERARCHY DEMONSTRATION ===\n");
  
  console.log("1. Creating instances:\n");
  
  const p = new Person("Parag Bajaj", 20);
  console.log("Person created:", p.displayInfo());
  
  const s = new Student("Parag", 20, "Junior", "Computer Science");
  console.log("Student created:", s.displayInfo());
  
  const t = new Teacher("Suyash Gupta", 28, "Mathematics", "Science", 5);
  console.log("Teacher created:", t.displayInfo());
  
  console.log("\n" + "=".repeat(50) + "\n");
  
  console.log("2. Method inheritance and overriding:\n");
  
  console.log("Base Person introduction:");
  console.log(p.introduce());
  
  console.log("\nStudent introduction (overridden):");
  console.log(s.introduce());
  
  console.log("\nTeacher introduction (overridden):");
  console.log(t.introduce());
  
  console.log("\n" + "=".repeat(50) + "\n");
  
  console.log("3. Polymorphism - same method, different behavior:\n");
  
  const people = [p, s, t];
  
  people.forEach((person, index) => {
    console.log(`Person ${index + 1}:`);
    console.log(`  Role: ${person.getRole()}`);
    console.log(`  Info: ${person.displayInfo()}`);
    console.log("");
  });
  
  console.log("=".repeat(50) + "\n");
  
  console.log("4. Subclass-specific methods:\n");
  
  console.log("Student-specific methods:");
  console.log(s.study());
  console.log(s.getAcademicInfo());
  
  console.log("\nTeacher-specific methods:");
  console.log(t.teach());
  console.log(t.getProfessionalInfo());
  
  console.log("\nTeacher-Student interaction:");
  console.log(t.assignGrade(s, "A+"));
  
  console.log("\n" + "=".repeat(50) + "\n");
  
  console.log("5. Type checking with instanceof:\n");
  
  console.log(`s instanceof Person: ${s instanceof Person}`);
  console.log(`s instanceof Student: ${s instanceof Student}`);
  console.log(`s instanceof Teacher: ${s instanceof Teacher}`);
  
  console.log(`t instanceof Person: ${t instanceof Person}`);
  console.log(`t instanceof Teacher: ${t instanceof Teacher}`);
  console.log(`t instanceof Student: ${t instanceof Student}`);
  
  console.log("\n" + "=".repeat(50) + "\n");
  
  console.log("6. Accessing parent class properties and methods:\n");
  
  class GraduateStudent extends Student {
    constructor(name, age, course, thesisTitle) {
      super(name, age, "Graduate", course);
      this.thesisTitle = thesisTitle;
    }
  
    displayInfo() {
      return `${super.displayInfo()}, Thesis: "${this.thesisTitle}"`;
    }
  
    introduce() {
      return `${super.introduce()} I'm working on my thesis: "${this.thesisTitle}".`;
    }
  
    getRole() {
      return "Graduate Student";
    }
  
    research() {
      return `${this.name} is researching for thesis: "${this.thesisTitle}".`;
    }
  }
  
  const gs = new GraduateStudent("Mark Thompson", 25, "Artificial Intelligence", "Machine Learning in Healthcare");
  
  console.log("Graduate Student (extends Student):");
  console.log(gs.displayInfo());
  console.log(gs.introduce());
  console.log(gs.research());
  console.log(`Role: ${gs.getRole()}`);
  
  console.log("\nInheritance chain demonstration:");
  console.log(`gs instanceof Person: ${gs instanceof Person}`);
  console.log(`gs instanceof Student: ${gs instanceof Student}`);
  console.log(`gs instanceof GraduateStudent: ${gs instanceof GraduateStudent}`);
  
  console.log("\n" + "=".repeat(60));
  console.log("🎓 Class Hierarchy Demonstration Complete! 🎓");
  console.log("=".repeat(60));
  