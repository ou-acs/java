var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter-3",
  "level": "1",
  "url": "frontmatter-3.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": " This book is a collection of learning materials that I used for over 10 years when I taught Java to grad students at Heinz College, CMU. Heinz has moved on to Python, so now I can share this with anyone who wishes to learn or revisit Java.  The courses I taught comprised much more than what is available in this book, such as videos from LinkedIn Learning or other reading materials that are copyrighted and cannot be included here. So the book is not comprehensive and has many gaps between one lesson to the next. I will continue to plug those gaps whenever I can.  "
},
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "sec-01-01-setup",
  "level": "1",
  "url": "sec-01-01-setup.html",
  "type": "Section",
  "number": "1.1",
  "title": "Lab setup",
  "body": " Lab setup  In this lab, you will get your computer ready and tested for future labs in this course by getting your Java and Eclipse installed and running, familiarizing yourself with Eclipse IDE, project, and packages, and understanding how to perform test-driven development using Junit library. Here are the steps:  Install Java JDK: https:\/\/www.oracle.com\/java\/technologies\/downloads\/   Install Eclipse: https:\/\/eclipseide.org\/   Create Workspace: Open Eclipse. It will ask you to create a Workspace. Enter a name for the folder where you want to store your java files.  Eclipse workspace creation     Create Project: Create a project called Labs in Eclipse (File -> New -> Java Project). You will use this for rest of the course. If you are using Java version 9 or higher, Eclipse will ask you if you want to create a Module or module-info file. Make sure you choose NOT to create a module or module-info file.   Eclipse workspace creation      Now watch the following video to learn more about the lab setup and test-driven development approach used in this course.   Here is the code file with some starter code to help you get started. Fill in the code where it says \/\/write your code here .  Note that the package name is lab0a .   Calculator   package lab0a; import java.util.Scanner; public class Calculator { int add(int x, int y) { \/\/write your code here return 0; } int subtract(int x, int y) { \/\/write your code here return 0; } int multiply (int x, int y) { \/\/write your code here return 0; } int divide(int x, int y) { \/\/write your code here return 0; } \/**DO NOT CHANGE THIS METHOD **\/ public static void main(String[] args) { Calculator calc = new Calculator(); Scanner input = new Scanner(System.in); System.out.println(\"Enter x\"); int x = input.nextInt(); System.out.println(\"Enter y\"); int y = input.nextInt(); System.out.printf(\"x + y = %d%n\", calc.add(x, y)); System.out.printf(\"x - y = %d%n\", calc.subtract(x, y)); System.out.printf(\"x * y = %d%n\", calc.multiply(x, y)); System.out.printf(\"x \/ y = %d%n\", calc.divide(x, y)); input.close(); } }    Test your program with the following JUnit test cases.   Calculator Test Cases   package lab0a; import static org.junit.Assert.*; import org.junit.Before; import org.junit.Test; public class TestCalculator { Calculator calc = new Calculator(); @Test public void test1_testAdd() { assertEquals(\"Test add\", 4, calc.add(2, 2)); } @Test public void test2_testSubtract() { assertEquals(\"Test subtract\", 0, calc.subtract(2, 2)); } @Test public void test3_testMultiply() { assertEquals(\"Test multiply\", 4, calc.multiply(2, 2)); } @Test public void test4_testDivide() { assertEquals(\"Test divide\", 1, calc.divide(2, 2)); } @Test public void test4_testDivideByZero() { assertEquals(\"Test divide by zero\", 0, calc.divide(2, 0)); } }    "
},
{
  "id": "lab-0a",
  "level": "2",
  "url": "sec-01-01-setup.html#lab-0a",
  "type": "Listing",
  "number": "1.1.1",
  "title": "Calculator",
  "body": " Calculator   package lab0a; import java.util.Scanner; public class Calculator { int add(int x, int y) { \/\/write your code here return 0; } int subtract(int x, int y) { \/\/write your code here return 0; } int multiply (int x, int y) { \/\/write your code here return 0; } int divide(int x, int y) { \/\/write your code here return 0; } \/**DO NOT CHANGE THIS METHOD **\/ public static void main(String[] args) { Calculator calc = new Calculator(); Scanner input = new Scanner(System.in); System.out.println(\"Enter x\"); int x = input.nextInt(); System.out.println(\"Enter y\"); int y = input.nextInt(); System.out.printf(\"x + y = %d%n\", calc.add(x, y)); System.out.printf(\"x - y = %d%n\", calc.subtract(x, y)); System.out.printf(\"x * y = %d%n\", calc.multiply(x, y)); System.out.printf(\"x \/ y = %d%n\", calc.divide(x, y)); input.close(); } }   "
},
{
  "id": "lab0a-test",
  "level": "2",
  "url": "sec-01-01-setup.html#lab0a-test",
  "type": "Listing",
  "number": "1.1.2",
  "title": "Calculator Test Cases",
  "body": " Calculator Test Cases   package lab0a; import static org.junit.Assert.*; import org.junit.Before; import org.junit.Test; public class TestCalculator { Calculator calc = new Calculator(); @Test public void test1_testAdd() { assertEquals(\"Test add\", 4, calc.add(2, 2)); } @Test public void test2_testSubtract() { assertEquals(\"Test subtract\", 0, calc.subtract(2, 2)); } @Test public void test3_testMultiply() { assertEquals(\"Test multiply\", 4, calc.multiply(2, 2)); } @Test public void test4_testDivide() { assertEquals(\"Test divide\", 1, calc.divide(2, 2)); } @Test public void test4_testDivideByZero() { assertEquals(\"Test divide by zero\", 0, calc.divide(2, 0)); } }   "
},
{
  "id": "sec-02-01-main-method",
  "level": "1",
  "url": "sec-02-01-main-method.html",
  "type": "Section",
  "number": "2.1",
  "title": "The main method",
  "body": " The main method  Video: The main method    Interactive Java Example   public class HelloWorld { public static void main(String[] args) { System.out.println(\"Hello, Java!\"); } }    "
},
{
  "id": "java-demo-1",
  "level": "2",
  "url": "sec-02-01-main-method.html#java-demo-1",
  "type": "Listing",
  "number": "2.1.1",
  "title": "Interactive Java Example",
  "body": " Interactive Java Example   public class HelloWorld { public static void main(String[] args) { System.out.println(\"Hello, Java!\"); } }   "
},
{
  "id": "sec-03-01-primitives",
  "level": "1",
  "url": "sec-03-01-primitives.html",
  "type": "Section",
  "number": "3.1",
  "title": "Primitive Data Types",
  "body": " Primitive Data Types  Video: Primitive Data Types     Match the data type with its correct category. Integral here means whole numbers whereas Floating means numbers with fractions.     int  byte  short  long  Integral    float  double  Floating    Text    Reference       When porting a Java program from one platform (say Windows) to another (say Unix), what needs to be done about data types?     If data type sizes are different for the new platform, then the program may need some modifications.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    Nothing needs to be done as JVM will take care of data-type differences.  Correct! JVM takes care of converting to the underlying operating system's data types.    Java written for one platform cannot be run on any other platform.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    None of the above.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.     "
},
{
  "id": "matching-datatype-1",
  "level": "2",
  "url": "sec-03-01-primitives.html#matching-datatype-1",
  "type": "Checkpoint",
  "number": "3.1.1",
  "title": "",
  "body": "  Match the data type with its correct category. Integral here means whole numbers whereas Floating means numbers with fractions.     int  byte  short  long  Integral    float  double  Floating    Text    Reference    "
},
{
  "id": "mcq-platform",
  "level": "2",
  "url": "sec-03-01-primitives.html#mcq-platform",
  "type": "Checkpoint",
  "number": "3.1.2",
  "title": "",
  "body": "  When porting a Java program from one platform (say Windows) to another (say Unix), what needs to be done about data types?     If data type sizes are different for the new platform, then the program may need some modifications.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    Nothing needs to be done as JVM will take care of data-type differences.  Correct! JVM takes care of converting to the underlying operating system's data types.    Java written for one platform cannot be run on any other platform.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    None of the above.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    "
},
{
  "id": "sec-03-02-type-conversions",
  "level": "1",
  "url": "sec-03-02-type-conversions.html",
  "type": "Section",
  "number": "3.2",
  "title": "Type Conversions",
  "body": " Type Conversions  Video: Type Conversions   "
},
{
  "id": "sec-04-01-lab-0b",
  "level": "1",
  "url": "sec-04-01-lab-0b.html",
  "type": "Section",
  "number": "4.1",
  "title": "Lab-0b",
  "body": " Lab-0b  In this lab, you will learn to   use float and int as primitive data types  use conditional statements    Problem statement  Write a program that takes two inputs from the user – weight in pounds and height in inches – and calculates BMI (Body Mass Index) using the formula:   reference: https:\/\/en.wikipedia.org\/wiki\/Body_mass_index   Based on this calculated BMI, the program should also print the category to which the person belongs as per the following table:   BMI categories    BMI  Category    < 18.5  Underweight    < 25  Normal    < 30  Overweight    >= 30  Obese     The console I\/O for all these four scenarios are shown below.   Scenario 1  Welcome to BMI Calculator! Please enter your weight in pounds 125 Please enter your height in inches 70 Your BMI is: 17.933674 Your rounded BMI is: 18 Your weight status is: Underweight    Scenario 2  Welcome to BMI Calculator! Please enter your weight in pounds 150 Please enter your height in inches 68 Your BMI is: 22.804932 Your rounded BMI is: 23 Your weight status is: Normal    Scenario 3  Welcome to BMI Calculator! Please enter your weight in pounds 170 Please enter your height in inches 65 Your BMI is: 28.28639 Your rounded BMI is: 28 Your weight status is: Overweight    Scenario 4  Welcome to BMI Calculator! Please enter your weight in pounds 170 Please enter your height in inches 60 Your BMI is: 33.197224 Your rounded BMI is: 33 Your weight status is: Obese    Solution Design   BMI Calculator class diagram   The program will have one class called BMICalculator that has four methods as shown in the class diagram. Refer to the comments given in BMICalculator.java listing provided below to know more about these methods.   Here is the code file with some starter code to help you get started. Fill in the code where it says \/\/write your code here .  Note that the package name is lab0b .   BMI Calculator   package lab0b; import java.util.Scanner; \/**BMICalculator takes two inputs - weight in pounds and height in inches - from the user * and calculates BMI according to the formula: BMI = (weight \/ (height * height)) * 703. * It gives output in two forms: float and integer. * It also tells the category to which the BMI belongs: underweight, normal, overweight, or obese * @author ndwivedi *\/ public class BMICalculator { \/**calculateBMI() returns calculated BMI as a float as per the formula given above *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE float calculateBMI(float weight, float height) { \/\/write your code here return 0; } \/**calculateRoundedBMI() returns the rounded value of BMI as an int. * It is calculated as per the formula given above. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE int calculateRoundedBMI(float weight, float height) { \/\/write your code here return 0; } \/**findBMIStatus() takes bmi value as a parameter and returns a String value that can be * Underweight, Normal, Overweight, or Obese. * Note that Java's string comparison is case-sensitive by default, unless otherwise specified. * The test-case for this method also compares the output in a case-sensitive manner. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE String findBMIStatus(float bmi) { \/\/write your code here return null; } \/\/DO NOT CHANGE THIS METHOD public static void main(String[] args) { BMICalculator bmiCalc = new BMICalculator(); Scanner input = new Scanner(System.in); System.out.println(\"Welcome to BMI Calculator!\"); System.out.println(\"Please enter your weight in pounds\"); float weight = input.nextFloat(); System.out.println(\"Please enter your height in inches\"); float height = input.nextFloat(); float bmi = bmiCalc.calculateBMI(weight, height); System.out.println(\"Your BMI is: \" + bmi ); System.out.println(\"Your rounded BMI is: \" + bmiCalc.calculateRoundedBMI(weight, height)); System.out.println(\"Your weight status is: \" + bmiCalc.findBMIStatus(bmi)); input.close(); } }    Test your program with the following JUnit test cases.   BMI Calculator Test Cases   package lab0b; import static org.junit.Assert.*; import org.junit.Test; public class TestBMICalculator { BMICalculator bmiCalc = new BMICalculator(); @Test public void test1_CalculateBMI() { assertEquals(\"Test calc BMI\", 25.845589, bmiCalc.calculateBMI(170, 68), 0.000001); } @Test public void test2_CalculateRoundedBMI() { assertEquals(\"Test rounded BMI\", 26, bmiCalc.calculateRoundedBMI(170, 68)); } @Test public void test3_FindBMIStatus_Underweight() { assertEquals(\"Test BMI status\", \"Underweight\", bmiCalc.findBMIStatus(18)); } @Test public void test4_FindBMIStatus_Normal() { assertEquals(\"Test BMI status\", \"Normal\", bmiCalc.findBMIStatus(20)); } @Test public void test5_FindBMIStatus_Overweight() { assertEquals(\"Test BMI status\", \"Overweight\", bmiCalc.findBMIStatus(25)); } @Test public void test6_FindBMIStatus_Obese() { assertEquals(\"Test BMI status\", \"Obese\", bmiCalc.findBMIStatus(30)); } }    "
},
{
  "id": "sec-04-01-lab-0b-6",
  "level": "2",
  "url": "sec-04-01-lab-0b.html#sec-04-01-lab-0b-6",
  "type": "Table",
  "number": "4.1.1",
  "title": "BMI categories",
  "body": " BMI categories    BMI  Category    < 18.5  Underweight    < 25  Normal    < 30  Overweight    >= 30  Obese    "
},
{
  "id": "lab-0b",
  "level": "2",
  "url": "sec-04-01-lab-0b.html#lab-0b",
  "type": "Listing",
  "number": "4.1.2",
  "title": "BMI Calculator",
  "body": " BMI Calculator   package lab0b; import java.util.Scanner; \/**BMICalculator takes two inputs - weight in pounds and height in inches - from the user * and calculates BMI according to the formula: BMI = (weight \/ (height * height)) * 703. * It gives output in two forms: float and integer. * It also tells the category to which the BMI belongs: underweight, normal, overweight, or obese * @author ndwivedi *\/ public class BMICalculator { \/**calculateBMI() returns calculated BMI as a float as per the formula given above *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE float calculateBMI(float weight, float height) { \/\/write your code here return 0; } \/**calculateRoundedBMI() returns the rounded value of BMI as an int. * It is calculated as per the formula given above. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE int calculateRoundedBMI(float weight, float height) { \/\/write your code here return 0; } \/**findBMIStatus() takes bmi value as a parameter and returns a String value that can be * Underweight, Normal, Overweight, or Obese. * Note that Java's string comparison is case-sensitive by default, unless otherwise specified. * The test-case for this method also compares the output in a case-sensitive manner. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE String findBMIStatus(float bmi) { \/\/write your code here return null; } \/\/DO NOT CHANGE THIS METHOD public static void main(String[] args) { BMICalculator bmiCalc = new BMICalculator(); Scanner input = new Scanner(System.in); System.out.println(\"Welcome to BMI Calculator!\"); System.out.println(\"Please enter your weight in pounds\"); float weight = input.nextFloat(); System.out.println(\"Please enter your height in inches\"); float height = input.nextFloat(); float bmi = bmiCalc.calculateBMI(weight, height); System.out.println(\"Your BMI is: \" + bmi ); System.out.println(\"Your rounded BMI is: \" + bmiCalc.calculateRoundedBMI(weight, height)); System.out.println(\"Your weight status is: \" + bmiCalc.findBMIStatus(bmi)); input.close(); } }   "
},
{
  "id": "lab0b-test",
  "level": "2",
  "url": "sec-04-01-lab-0b.html#lab0b-test",
  "type": "Listing",
  "number": "4.1.3",
  "title": "BMI Calculator Test Cases",
  "body": " BMI Calculator Test Cases   package lab0b; import static org.junit.Assert.*; import org.junit.Test; public class TestBMICalculator { BMICalculator bmiCalc = new BMICalculator(); @Test public void test1_CalculateBMI() { assertEquals(\"Test calc BMI\", 25.845589, bmiCalc.calculateBMI(170, 68), 0.000001); } @Test public void test2_CalculateRoundedBMI() { assertEquals(\"Test rounded BMI\", 26, bmiCalc.calculateRoundedBMI(170, 68)); } @Test public void test3_FindBMIStatus_Underweight() { assertEquals(\"Test BMI status\", \"Underweight\", bmiCalc.findBMIStatus(18)); } @Test public void test4_FindBMIStatus_Normal() { assertEquals(\"Test BMI status\", \"Normal\", bmiCalc.findBMIStatus(20)); } @Test public void test5_FindBMIStatus_Overweight() { assertEquals(\"Test BMI status\", \"Overweight\", bmiCalc.findBMIStatus(25)); } @Test public void test6_FindBMIStatus_Obese() { assertEquals(\"Test BMI status\", \"Obese\", bmiCalc.findBMIStatus(30)); } }   "
},
{
  "id": "backmatter-2",
  "level": "1",
  "url": "backmatter-2.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
