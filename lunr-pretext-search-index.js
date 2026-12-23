var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter-3",
  "level": "1",
  "url": "frontmatter-3.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": " This book is a collection of learning materials that I used for over 10 years when I taught Java to grad students at Heinz College, CMU. Heinz has moved on to Python, so now I can share this with anyone who wishes to learn or revisit Java. This is work in progress as I continue to add materials one chapter at a time.  The courses I taught comprised much more than what is available in this book, such as videos from LinkedIn Learning or other reading materials that are copyrighted and cannot be included here. So the book is not comprehensive and has many gaps between one lesson to the next. I will continue to plug those gaps whenever I can.  "
},
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Copyright",
  "number": "",
  "title": "Copyright",
  "body": "  "
},
{
  "id": "sec-01-01-setup",
  "level": "1",
  "url": "sec-01-01-setup.html",
  "type": "Section",
  "number": "1.1",
  "title": "Lab setup",
  "body": " Lab setup   Setup the dev environment  In this lab, you will get your computer ready and tested for future labs in this course by getting your Java and Eclipse installed and running, familiarizing yourself with Eclipse IDE, project, and packages, and understanding how to perform test-driven development using Junit library. Here are the steps:  Install Java JDK: https:\/\/www.oracle.com\/java\/technologies\/downloads\/   Install Eclipse: https:\/\/eclipseide.org\/   Create Workspace: Open Eclipse. It will ask you to create a Workspace. Enter a name for the folder where you want to store your java files.  Eclipse workspace creation     Create Project: Create a project called Labs in Eclipse (File -> New -> Java Project). You will use this for rest of the course. If you are using Java version 9 or higher, Eclipse will ask you if you want to create a Module or module-info file. Make sure you choose NOT to create a module or module-info file.   Eclipse workspace creation       Now watch the following video to learn more about the lab setup and test-driven development approach used in this course.   Here is the code file with some starter code to help you get started. Fill in the code where it says \/\/write your code here .  Note that the package name is lab0a .   Calculator.java   package lab0a; import java.util.Scanner; public class Calculator { int add(int x, int y) { \/\/write your code here return 0; } int subtract(int x, int y) { \/\/write your code here return 0; } int multiply (int x, int y) { \/\/write your code here return 0; } int divide(int x, int y) { \/\/write your code here return 0; } \/**DO NOT CHANGE THIS METHOD **\/ public static void main(String[] args) { Calculator calc = new Calculator(); Scanner input = new Scanner(System.in); System.out.println(\"Enter x\"); int x = input.nextInt(); System.out.println(\"Enter y\"); int y = input.nextInt(); System.out.printf(\"x + y = %d%n\", calc.add(x, y)); System.out.printf(\"x - y = %d%n\", calc.subtract(x, y)); System.out.printf(\"x * y = %d%n\", calc.multiply(x, y)); System.out.printf(\"x \/ y = %d%n\", calc.divide(x, y)); input.close(); } }    Test your program with the following JUnit test cases.   Calculator Test Cases   package lab0a; import static org.junit.Assert.*; import org.junit.Before; import org.junit.Test; public class TestCalculator { Calculator calc = new Calculator(); @Test public void test1_testAdd() { assertEquals(\"Test add\", 4, calc.add(2, 2)); } @Test public void test2_testSubtract() { assertEquals(\"Test subtract\", 0, calc.subtract(2, 2)); } @Test public void test3_testMultiply() { assertEquals(\"Test multiply\", 4, calc.multiply(2, 2)); } @Test public void test4_testDivide() { assertEquals(\"Test divide\", 1, calc.divide(2, 2)); } @Test public void test4_testDivideByZero() { assertEquals(\"Test divide by zero\", 0, calc.divide(2, 0)); } }    "
},
{
  "id": "lab-0a",
  "level": "2",
  "url": "sec-01-01-setup.html#lab-0a",
  "type": "Listing",
  "number": "1.1.1",
  "title": "Calculator.java",
  "body": " Calculator.java   package lab0a; import java.util.Scanner; public class Calculator { int add(int x, int y) { \/\/write your code here return 0; } int subtract(int x, int y) { \/\/write your code here return 0; } int multiply (int x, int y) { \/\/write your code here return 0; } int divide(int x, int y) { \/\/write your code here return 0; } \/**DO NOT CHANGE THIS METHOD **\/ public static void main(String[] args) { Calculator calc = new Calculator(); Scanner input = new Scanner(System.in); System.out.println(\"Enter x\"); int x = input.nextInt(); System.out.println(\"Enter y\"); int y = input.nextInt(); System.out.printf(\"x + y = %d%n\", calc.add(x, y)); System.out.printf(\"x - y = %d%n\", calc.subtract(x, y)); System.out.printf(\"x * y = %d%n\", calc.multiply(x, y)); System.out.printf(\"x \/ y = %d%n\", calc.divide(x, y)); input.close(); } }   "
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
  "body": " Primitive Data Types  Video: Primitive Data Types     Match the data type with its correct category. Integral here means whole numbers whereas Floating means numbers with fractions. Drag the data type on the left to the correct box on the right.     int  byte  short  long  Integral    float  double  Floating    Text    Reference       When porting a Java program from one platform (say Windows) to another (say Unix), what needs to be done about data types?     If data type sizes are different for the new platform, then the program may need some modifications.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    Nothing needs to be done as JVM will take care of data-type differences.  Correct! JVM takes care of converting to the underlying operating system's data types.    Java written for one platform cannot be run on any other platform.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    None of the above.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.     "
},
{
  "id": "matching-datatype-1",
  "level": "2",
  "url": "sec-03-01-primitives.html#matching-datatype-1",
  "type": "Checkpoint",
  "number": "3.1.1",
  "title": "",
  "body": "  Match the data type with its correct category. Integral here means whole numbers whereas Floating means numbers with fractions. Drag the data type on the left to the correct box on the right.     int  byte  short  long  Integral    float  double  Floating    Text    Reference    "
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
  "body": " Lab-0b  In this lab, you will learn to   use float and int as primitive data types  use conditional statements    Problem statement  Write a program that takes two inputs from the user – weight in pounds and height in inches – and calculates BMI (Body Mass Index) using the formula:   reference: https:\/\/en.wikipedia.org\/wiki\/Body_mass_index   Based on this calculated BMI, the program should also print the category to which the person belongs as per the following table:   BMI categories    BMI  Category    < 18.5  Underweight    < 25  Normal    < 30  Overweight    >= 30  Obese     The console I\/O for all these four scenarios are shown below.   Scenario 1  Welcome to BMI Calculator! Please enter your weight in pounds 125 Please enter your height in inches 70 Your BMI is: 17.933674 Your rounded BMI is: 18 Your weight status is: Underweight    Scenario 2  Welcome to BMI Calculator! Please enter your weight in pounds 150 Please enter your height in inches 68 Your BMI is: 22.804932 Your rounded BMI is: 23 Your weight status is: Normal    Scenario 3  Welcome to BMI Calculator! Please enter your weight in pounds 170 Please enter your height in inches 65 Your BMI is: 28.28639 Your rounded BMI is: 28 Your weight status is: Overweight    Scenario 4  Welcome to BMI Calculator! Please enter your weight in pounds 170 Please enter your height in inches 60 Your BMI is: 33.197224 Your rounded BMI is: 33 Your weight status is: Obese    Solution Design   BMI Calculator class diagram   The program will have one class called BMICalculator that has four methods as shown in the class diagram. Refer to the comments given in BMICalculator.java listing provided below to know more about these methods.   Here is the code file with some starter code to help you get started. Fill in the code where it says \/\/write your code here .  Note that the package name is lab0b .   BMICalculator.java   package lab0b; import java.util.Scanner; \/**BMICalculator takes two inputs - weight in pounds and height in inches - from the user * and calculates BMI according to the formula: BMI = (weight \/ (height * height)) * 703. * It gives output in two forms: float and integer. * It also tells the category to which the BMI belongs: underweight, normal, overweight, or obese * @author ndwivedi *\/ public class BMICalculator { \/**calculateBMI() returns calculated BMI as a float as per the formula given above *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE float calculateBMI(float weight, float height) { \/\/write your code here return 0; } \/**calculateRoundedBMI() returns the rounded value of BMI as an int. * It is calculated as per the formula given above. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE int calculateRoundedBMI(float weight, float height) { \/\/write your code here return 0; } \/**findBMIStatus() takes bmi value as a parameter and returns a String value that can be * Underweight, Normal, Overweight, or Obese. * Note that Java's string comparison is case-sensitive by default, unless otherwise specified. * The test-case for this method also compares the output in a case-sensitive manner. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE String findBMIStatus(float bmi) { \/\/write your code here return null; } \/\/DO NOT CHANGE THIS METHOD public static void main(String[] args) { BMICalculator bmiCalc = new BMICalculator(); Scanner input = new Scanner(System.in); System.out.println(\"Welcome to BMI Calculator!\"); System.out.println(\"Please enter your weight in pounds\"); float weight = input.nextFloat(); System.out.println(\"Please enter your height in inches\"); float height = input.nextFloat(); float bmi = bmiCalc.calculateBMI(weight, height); System.out.println(\"Your BMI is: \" + bmi ); System.out.println(\"Your rounded BMI is: \" + bmiCalc.calculateRoundedBMI(weight, height)); System.out.println(\"Your weight status is: \" + bmiCalc.findBMIStatus(bmi)); input.close(); } }    Test your program with the following JUnit test cases.   BMI Calculator Test Cases   package lab0b; import static org.junit.Assert.*; import org.junit.Test; public class TestBMICalculator { BMICalculator bmiCalc = new BMICalculator(); @Test public void test1_CalculateBMI() { assertEquals(\"Test calc BMI\", 25.845589, bmiCalc.calculateBMI(170, 68), 0.000001); } @Test public void test2_CalculateRoundedBMI() { assertEquals(\"Test rounded BMI\", 26, bmiCalc.calculateRoundedBMI(170, 68)); } @Test public void test3_FindBMIStatus_Underweight() { assertEquals(\"Test BMI status\", \"Underweight\", bmiCalc.findBMIStatus(18)); } @Test public void test4_FindBMIStatus_Normal() { assertEquals(\"Test BMI status\", \"Normal\", bmiCalc.findBMIStatus(20)); } @Test public void test5_FindBMIStatus_Overweight() { assertEquals(\"Test BMI status\", \"Overweight\", bmiCalc.findBMIStatus(25)); } @Test public void test6_FindBMIStatus_Obese() { assertEquals(\"Test BMI status\", \"Obese\", bmiCalc.findBMIStatus(30)); } }    "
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
  "title": "BMICalculator.java",
  "body": " BMICalculator.java   package lab0b; import java.util.Scanner; \/**BMICalculator takes two inputs - weight in pounds and height in inches - from the user * and calculates BMI according to the formula: BMI = (weight \/ (height * height)) * 703. * It gives output in two forms: float and integer. * It also tells the category to which the BMI belongs: underweight, normal, overweight, or obese * @author ndwivedi *\/ public class BMICalculator { \/**calculateBMI() returns calculated BMI as a float as per the formula given above *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE float calculateBMI(float weight, float height) { \/\/write your code here return 0; } \/**calculateRoundedBMI() returns the rounded value of BMI as an int. * It is calculated as per the formula given above. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE int calculateRoundedBMI(float weight, float height) { \/\/write your code here return 0; } \/**findBMIStatus() takes bmi value as a parameter and returns a String value that can be * Underweight, Normal, Overweight, or Obese. * Note that Java's string comparison is case-sensitive by default, unless otherwise specified. * The test-case for this method also compares the output in a case-sensitive manner. *\/ \/\/DO NOT CHANGE THE METHOD SIGNATURE String findBMIStatus(float bmi) { \/\/write your code here return null; } \/\/DO NOT CHANGE THIS METHOD public static void main(String[] args) { BMICalculator bmiCalc = new BMICalculator(); Scanner input = new Scanner(System.in); System.out.println(\"Welcome to BMI Calculator!\"); System.out.println(\"Please enter your weight in pounds\"); float weight = input.nextFloat(); System.out.println(\"Please enter your height in inches\"); float height = input.nextFloat(); float bmi = bmiCalc.calculateBMI(weight, height); System.out.println(\"Your BMI is: \" + bmi ); System.out.println(\"Your rounded BMI is: \" + bmiCalc.calculateRoundedBMI(weight, height)); System.out.println(\"Your weight status is: \" + bmiCalc.findBMIStatus(bmi)); input.close(); } }   "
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
  "id": "sec-05-01-reference-datatype",
  "level": "1",
  "url": "sec-05-01-reference-datatype.html",
  "type": "Section",
  "number": "5.1",
  "title": "Reference Data Types",
  "body": " Reference Data Types  Video: Reference Data Types     The statement ‘Java is a statically typed language’ means:     Java is case-sensitive.  Incorrect. Case-sensitivity is associated only with names and character values stored in Java.    Java variables type needs to be declared before being used.  Correct! You must declare the data type of a variable before it can be used. While you can convert the type of its value based on type-compatibility, e.g. converting a char value to an int value, the variable itself will be fixed to a certain type.    Java identifier naming must follow naming-conventions.  Incorrect! Naming conventions are used only to make your code readable.    All of the above.  Incorrect! This feature is specific to Java's data types.       What does the statement ‘strings are immutable in Java’ mean?     Once the string variable is assigned a string value, its value cannot be changed.  Incorrect! The fact that you have String variables, their values can always be 'varied'.    Strings once created cannot be erased from the memory .  Incorrect! While you cannot erase a specific String from memory through your program, it gets automatically cleared when no longer being used, by Java's garbage-collection operation as part of its memory management.    When the value of a string variable is changed, Java internally uses a new memory location to store the new value instead of changing the old value.  Correct!    All of the above.  Incorrect! The immutability of String is related to how every time you change it, it begins to point to a new location that has the changed value.     "
},
{
  "id": "mcq-statically-typed",
  "level": "2",
  "url": "sec-05-01-reference-datatype.html#mcq-statically-typed",
  "type": "Checkpoint",
  "number": "5.1.1",
  "title": "",
  "body": "  The statement ‘Java is a statically typed language’ means:     Java is case-sensitive.  Incorrect. Case-sensitivity is associated only with names and character values stored in Java.    Java variables type needs to be declared before being used.  Correct! You must declare the data type of a variable before it can be used. While you can convert the type of its value based on type-compatibility, e.g. converting a char value to an int value, the variable itself will be fixed to a certain type.    Java identifier naming must follow naming-conventions.  Incorrect! Naming conventions are used only to make your code readable.    All of the above.  Incorrect! This feature is specific to Java's data types.    "
},
{
  "id": "mcq-immutable",
  "level": "2",
  "url": "sec-05-01-reference-datatype.html#mcq-immutable",
  "type": "Checkpoint",
  "number": "5.1.2",
  "title": "",
  "body": "  What does the statement ‘strings are immutable in Java’ mean?     Once the string variable is assigned a string value, its value cannot be changed.  Incorrect! The fact that you have String variables, their values can always be 'varied'.    Strings once created cannot be erased from the memory .  Incorrect! While you cannot erase a specific String from memory through your program, it gets automatically cleared when no longer being used, by Java's garbage-collection operation as part of its memory management.    When the value of a string variable is changed, Java internally uses a new memory location to store the new value instead of changing the old value.  Correct!    All of the above.  Incorrect! The immutability of String is related to how every time you change it, it begins to point to a new location that has the changed value.    "
},
{
  "id": "sec-05-02-more-wrappers",
  "level": "1",
  "url": "sec-05-02-more-wrappers.html",
  "type": "Section",
  "number": "5.2",
  "title": "More Wrappers",
  "body": " More Wrappers  Video: More Wrappers     What will the following code print?    String string = \"One , 1\"; String[] array = string.split(\",\"); int number = Integer.parseInt(array[1]); System.out.println(number);       One  Incorrect! Note that there are some spaces around comma, and also One is not at index 1.    1  Incorrect! Note that there are some spaces around comma.    One 1  Incorrect! Note that the 2nd statement is splitting the string, and there are some spaces around comma.    It will throw an error.  Correct! There are some spaces around comma which need to be trimmed before the number at index 1 can be converted to int.       Given the following code, what needs to be done to fix it?    String string = \"One , 1\"; String[] array = string.split(\",\"); int number = Integer.parseInt(array[1]); System.out.println(number);       No need to change anything. This code works!  Incorrect! This code will throw a NumberFormatException at run time. Note that there are extra spaces around comma in the string that need to be trimmed.    Change string.split(\",\") to string.split(\"\\,\")  Incorrect! As was shown in the video, the regex for comma doesn't require a backslash.    Change Integer.parseInt(array[1]) to Integer.parseInt(array[2]).  Incorrect! The array index is correct. It is the spaces around the comma that need to be trimmed.    Change Integer.parseInt(array[1]) to Integer.parseInt(array[1].trim())  Correct! Remember to do this every time you read string data and you need to extract numbers out of it.       In the following code, two variables i and bi are defined. Then i is incremented by the value stored in bi, as shown. Now you need to increment the value stored in bi by i. What would be the correct code statement to do that?    BigInteger bi = new BigInteger(\"10\"); int i = 10; i = i + bi.intValue();       bi = bi + i;  Incorrect! Remember that BigInteger does arithmetic by using its methods, such as add(), and not using operators such as +.    bi = bi.add(i);  Incorrect! bi.add() method takes BigInteger as a parameter and not an int.    bi = bi.add(BigInteger.valueOf(i));  Correct!    bi = bi + new BigInteger(i);  Incorrect! Remember that BigInteger does arithmetic by using its methods, such as add(), and not using operators such as +.     "
},
{
  "id": "mcq-parseint",
  "level": "2",
  "url": "sec-05-02-more-wrappers.html#mcq-parseint",
  "type": "Checkpoint",
  "number": "5.2.1",
  "title": "",
  "body": "  What will the following code print?    String string = \"One , 1\"; String[] array = string.split(\",\"); int number = Integer.parseInt(array[1]); System.out.println(number);       One  Incorrect! Note that there are some spaces around comma, and also One is not at index 1.    1  Incorrect! Note that there are some spaces around comma.    One 1  Incorrect! Note that the 2nd statement is splitting the string, and there are some spaces around comma.    It will throw an error.  Correct! There are some spaces around comma which need to be trimmed before the number at index 1 can be converted to int.    "
},
{
  "id": "mcq-trim",
  "level": "2",
  "url": "sec-05-02-more-wrappers.html#mcq-trim",
  "type": "Checkpoint",
  "number": "5.2.3",
  "title": "",
  "body": "  Given the following code, what needs to be done to fix it?    String string = \"One , 1\"; String[] array = string.split(\",\"); int number = Integer.parseInt(array[1]); System.out.println(number);       No need to change anything. This code works!  Incorrect! This code will throw a NumberFormatException at run time. Note that there are extra spaces around comma in the string that need to be trimmed.    Change string.split(\",\") to string.split(\"\\,\")  Incorrect! As was shown in the video, the regex for comma doesn't require a backslash.    Change Integer.parseInt(array[1]) to Integer.parseInt(array[2]).  Incorrect! The array index is correct. It is the spaces around the comma that need to be trimmed.    Change Integer.parseInt(array[1]) to Integer.parseInt(array[1].trim())  Correct! Remember to do this every time you read string data and you need to extract numbers out of it.    "
},
{
  "id": "mcq-big-integer",
  "level": "2",
  "url": "sec-05-02-more-wrappers.html#mcq-big-integer",
  "type": "Checkpoint",
  "number": "5.2.5",
  "title": "",
  "body": "  In the following code, two variables i and bi are defined. Then i is incremented by the value stored in bi, as shown. Now you need to increment the value stored in bi by i. What would be the correct code statement to do that?    BigInteger bi = new BigInteger(\"10\"); int i = 10; i = i + bi.intValue();       bi = bi + i;  Incorrect! Remember that BigInteger does arithmetic by using its methods, such as add(), and not using operators such as +.    bi = bi.add(i);  Incorrect! bi.add() method takes BigInteger as a parameter and not an int.    bi = bi.add(BigInteger.valueOf(i));  Correct!    bi = bi + new BigInteger(i);  Incorrect! Remember that BigInteger does arithmetic by using its methods, such as add(), and not using operators such as +.    "
},
{
  "id": "sec-06-01-lab-01-namesorter",
  "level": "1",
  "url": "sec-06-01-lab-01-namesorter.html",
  "type": "Section",
  "number": "6.1",
  "title": "Lab 1",
  "body": " Lab 1  In this lab, you will learn to use Console I\/O, Strings, Arrays, and Loops   Problem statement  Write a program that takes n number of names as strings, prints them out in alphabetically sorted order, and then searches for a name input by the user in the sorted strings. The user may enter the names in upper or lower case as shown in Scenario 1 & 2. In other words, your program should be case-insensitive. If the name is not found, the output should be as shown in Scenario 3. If the number of names to store as entered by user is 0 or a negative number, then the program should simply print ‘GoodBye!’ and exit as shown in Scenario 4.   The console I\/O for all these four scenarios are shown below.   Scenario 1: n = 3; Same case search string found  *** How many names to store? *** 3 Enter name 1 Jason Enter name 2 Christine Enter name 3 Angela *** Enter the name to search *** Angela *** Names in sorted order *** 1. Angela 2. Christine 3. Jason Angela found at position 1    Scenario 2: n=3; Different case Search string found  *** How many names to store? *** 3 Enter name 1 Eric Enter name 2 anthony Enter name 3 jesse *** Enter the name to search *** Anthony *** Names in sorted order *** 1. Anthony 2. Eric 3. Jesse Anthony found at position 1    Scenario 3: n = 3. Search String not found  *** How many names to store? *** 3 Enter name 1 Qais Enter name 2 Colin Enter name 3 Fritz *** Enter the name to search *** Ann *** Names in sorted order *** 1. Colin 2. Fritz 3. Qais Sorry! Ann not found!    Scenario 4: n = 0  *** How many names to store? *** 0 Good Bye!    Solution Design  The program has one class NameSorter() that has three methods as shown in the class diagram below.  The main() method gets the program started, and takes user inputs and prints some output. It invokes the getNameInputs() and sortAndSearch() methods as needed. While main() method is fully coded for you, you need to write the code for the remaining two methods. The specifications for these two methods is provided in the NameSorter.java file as comments.  Hint: To sort the names, look up java docs to find a class named Arrays and its method sort(). Here is the link.   NameSorter class diagram   Here is the code file with some starter code to help you get started. Fill in the code where it says \/\/write your code here .  Note that the package name is lab1 .   NameSorter.java   package lab1; import java.util.Scanner; \/**NameSorter class takes n number of names in the form of string inputs * from the user. It then asks user for which name to search for. * It sorts the names entered by the user, and then prints the * position of the search-name in the sorted list of the names, * if it is found. *\/ public class NameSorter { Scanner input = new Scanner(System.in); \/**getNameInputs takes an int parameter n and creates an array of size n. * It then asks user to Enter n names that get stored in the array. * It uses the helper method toTitleCase() to convert all names to Title case. * It returns the array filled with names entered by the user. *\/ String[] getNameInputs(int n) { \/\/write your code here return null; } \/**toTitleCase() takes one string argument as name and returns the string in title case. * If the name is null or the string is empty, it returns null. *\/ String toTitleCase(String name) { \/\/write your code here return null; } \/**sortAndSearch() takes two arguments. The first is an array of strings and the second * is a searchString. The method first sorts the array in increasing alphabetical order, * and prints it in that order. * It then searches for the searchString in a case-insensitive way. If the searchString is found, * it returns the position of the searchString according to the sorted list. * If it is not found, then it returns -1. *\/ int sortAndsearch(String[] strings, String searchString) { \/\/write your code here return 0; } \/**DO NOT CHANGE THIS METHOD *\/ public static void main(String[] args) { NameSorter ns = new NameSorter(); System.out.println(\"*** How many names to store? ***\"); int n = ns.input.nextInt(); if (n > 0) { String[] names = ns.getNameInputs(n); System.out.println(\"*** Enter the name to search ***\"); String name = ns.input.next(); int position = ns.sortAndsearch(names, name); if (position >=0 ) System.out.println(name + \" found at position \" + (position+1)); else System.out.println(\"Sorry! \" + name + \" not found!\"); } else System.out.println(\"Good Bye!\"); } }    Test your program with the following JUnit test cases.   NameSorter Test Cases   package lab1; import static org.junit.Assert.*; import org.junit.Test; public class TestNameSorter { NameSorter nameSorter = new NameSorter(); String[] names = {\"Lisa\", \"Sarah\", \"Ben\", \"Adam\", \"Ryan\"}; @Test public void test1_sortAndSearchExistingNameSameCase() { int position = nameSorter.sortAndsearch(names, \"Ben\"); assertEquals(\"Test search existing name same case\", 1, position); } @Test public void test2_sortAndSearchExistingNameDifferentCase() { int position = nameSorter.sortAndsearch(names, \"ben\"); assertEquals(\"Test search existing name different case\", 1, position); } @Test public void test3_sortAndSearchMissingName() { int position = nameSorter.sortAndsearch(names, \"Ann\"); assertEquals(\"Test search missing name\", -1, position); } @Test public void test4_sortAndSearchNullName() { int position = nameSorter.sortAndsearch(names, null); assertEquals(\"Test search null name\", -1, position); } @Test public void test5_sortAndSearchNullArray() { String[] names = null; int position = nameSorter.sortAndsearch(names, null); assertEquals(\"Test search null array\", -1, position); } @Test public void test6_toTitleCaseFromAllLower() { assertEquals(\"Test all lower case input\", \"Lisa\", nameSorter.toTitleCase(\"lisa\")); } @Test public void test7_toTitleCaseFromAllUpper() { assertEquals(\"Test all upper case input\", \"Lisa\", nameSorter.toTitleCase(\"LISA\")); } @Test public void test8_toTitleCaseFromTitle() { assertEquals(\"Test title case input\", \"Lisa\", nameSorter.toTitleCase(\"Lisa\")); } @Test public void test9_toTitleCaseNull() { assertEquals(\"Test null input\", null, nameSorter.toTitleCase(null)); } @Test public void test10_toTitleCaseEmpty() { assertEquals(\"Test null input\", null, nameSorter.toTitleCase(\"\")); } }     "
},
{
  "id": "lab1",
  "level": "2",
  "url": "sec-06-01-lab-01-namesorter.html#lab1",
  "type": "Listing",
  "number": "6.1.1",
  "title": "NameSorter.java",
  "body": " NameSorter.java   package lab1; import java.util.Scanner; \/**NameSorter class takes n number of names in the form of string inputs * from the user. It then asks user for which name to search for. * It sorts the names entered by the user, and then prints the * position of the search-name in the sorted list of the names, * if it is found. *\/ public class NameSorter { Scanner input = new Scanner(System.in); \/**getNameInputs takes an int parameter n and creates an array of size n. * It then asks user to Enter n names that get stored in the array. * It uses the helper method toTitleCase() to convert all names to Title case. * It returns the array filled with names entered by the user. *\/ String[] getNameInputs(int n) { \/\/write your code here return null; } \/**toTitleCase() takes one string argument as name and returns the string in title case. * If the name is null or the string is empty, it returns null. *\/ String toTitleCase(String name) { \/\/write your code here return null; } \/**sortAndSearch() takes two arguments. The first is an array of strings and the second * is a searchString. The method first sorts the array in increasing alphabetical order, * and prints it in that order. * It then searches for the searchString in a case-insensitive way. If the searchString is found, * it returns the position of the searchString according to the sorted list. * If it is not found, then it returns -1. *\/ int sortAndsearch(String[] strings, String searchString) { \/\/write your code here return 0; } \/**DO NOT CHANGE THIS METHOD *\/ public static void main(String[] args) { NameSorter ns = new NameSorter(); System.out.println(\"*** How many names to store? ***\"); int n = ns.input.nextInt(); if (n > 0) { String[] names = ns.getNameInputs(n); System.out.println(\"*** Enter the name to search ***\"); String name = ns.input.next(); int position = ns.sortAndsearch(names, name); if (position >=0 ) System.out.println(name + \" found at position \" + (position+1)); else System.out.println(\"Sorry! \" + name + \" not found!\"); } else System.out.println(\"Good Bye!\"); } }   "
},
{
  "id": "lab1-test",
  "level": "2",
  "url": "sec-06-01-lab-01-namesorter.html#lab1-test",
  "type": "Listing",
  "number": "6.1.2",
  "title": "NameSorter Test Cases",
  "body": " NameSorter Test Cases   package lab1; import static org.junit.Assert.*; import org.junit.Test; public class TestNameSorter { NameSorter nameSorter = new NameSorter(); String[] names = {\"Lisa\", \"Sarah\", \"Ben\", \"Adam\", \"Ryan\"}; @Test public void test1_sortAndSearchExistingNameSameCase() { int position = nameSorter.sortAndsearch(names, \"Ben\"); assertEquals(\"Test search existing name same case\", 1, position); } @Test public void test2_sortAndSearchExistingNameDifferentCase() { int position = nameSorter.sortAndsearch(names, \"ben\"); assertEquals(\"Test search existing name different case\", 1, position); } @Test public void test3_sortAndSearchMissingName() { int position = nameSorter.sortAndsearch(names, \"Ann\"); assertEquals(\"Test search missing name\", -1, position); } @Test public void test4_sortAndSearchNullName() { int position = nameSorter.sortAndsearch(names, null); assertEquals(\"Test search null name\", -1, position); } @Test public void test5_sortAndSearchNullArray() { String[] names = null; int position = nameSorter.sortAndsearch(names, null); assertEquals(\"Test search null array\", -1, position); } @Test public void test6_toTitleCaseFromAllLower() { assertEquals(\"Test all lower case input\", \"Lisa\", nameSorter.toTitleCase(\"lisa\")); } @Test public void test7_toTitleCaseFromAllUpper() { assertEquals(\"Test all upper case input\", \"Lisa\", nameSorter.toTitleCase(\"LISA\")); } @Test public void test8_toTitleCaseFromTitle() { assertEquals(\"Test title case input\", \"Lisa\", nameSorter.toTitleCase(\"Lisa\")); } @Test public void test9_toTitleCaseNull() { assertEquals(\"Test null input\", null, nameSorter.toTitleCase(null)); } @Test public void test10_toTitleCaseEmpty() { assertEquals(\"Test null input\", null, nameSorter.toTitleCase(\"\")); } }   "
},
{
  "id": "sec-07-quiz-01",
  "level": "1",
  "url": "sec-07-quiz-01.html",
  "type": "Section",
  "number": "7.1",
  "title": "Quiz 1",
  "body": " Quiz 1    What will print after the following piece of code is executed?   int a = 3; int b = 5; int c = (a++) + (++b) System.out.println(a +\", \" + b + \", \", + c);      3, 5, 8  Incorrect!    4, 6, 10  Incorrect!    4, 6, 9  Correct!    4, 6, 8  Incorrect!       Given the following code, when will the while-loop exit?   boolean flag = false; int guess = 0; Scanner input = new Scanner(System.in); while (flag) { System.out.println(\"Guess a number between 0 an 9\"); guess = input.nextInt(); switch (guess) { case 8: flag = !flag; break; default: continue; } } input.close();      When user will input 8.  Correct!    When user will input any number between 0 an 9.  Incorrect!    This loop will never exit.  Incorrect!    It is hard to tell as we do not know what the user will enter.  Incorrect!       We know that int data type in Java can hold 4 bytes. Based on that how many bytes can the following data type hold? Drag the data type on the left to the correct box on the right.     Integer  4    BigInteger  As long as any String data    8    Depends on the operating system    Depends on Java version       Select the statement(s) that will print when following code is executed and user enters 'pm'.   Scanner input = new Scanner(System.in); System.out.println(\"Is it AM or PM\"?); switch (input.next()) { case \"AM\": case \"am\": System.out.println(\"Good morning!\"); case \"PM\": case \"pm\": System.out.prinltn(\"Good evening!\"); default: System.out.println(\"Good bye!\"); } input.close();      Good morning!  Incorrect!    Good evening!  Correct!    Good bye!  Correct!    Nothing will print.  Incorrect!       What will print when the following loop is executed?   for (int i = 0; ; i++){ System.out.println(i + \" \"); if (i % 2 == 0) break; }      0  Correct!    0 1  Incorrect!    0 1 2  Incorrect!    This is an infinite loop.  Incorrect!       Given the code below, which of the following statements is correct?   public class StringUser { public static void main(String[] args){ String s1 = \"Hello \"; String s2 = \"World\"; s1 = s1.concat(s2); } }      The new string \"Hello World\" will overwrite old string \"Hello\" in the memory.  Incorrect!    s1 will point both to the old \"Hello\" string and \"World\" string.  Incorrect!    A new string \"Hello World\" will be created in memory and s1 will point to this new string.  Correct!    String s2 will be moved next to string s1's location in the memory to make \"Hello World\".  Incorrect!       Which of the following provides highest precision when dealing with real numbers?     Primitive type float  Incorrect!    Primitive type double  Incorrect!    Wrapper class Double  Incorrect!    Wrapper class Float  Incorrect!    Wrapper class BigInteger  Incorrect!    Wrapper class BigDecimal  Correct!       What does the statement 'Java is a statically typed language' mean?     Java has 'static' as one of its data types  Incorrect!    Java requires 'public static void main(String[] args) in all programs  Incorrect!    Java requires the data-type of variables to be declared before being used  Correct!    Java data types can be changed as long as they are declared static  Incorrect!     "
},
{
  "id": "mcq-operator",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-operator",
  "type": "Checkpoint",
  "number": "7.1.1",
  "title": "",
  "body": "  What will print after the following piece of code is executed?   int a = 3; int b = 5; int c = (a++) + (++b) System.out.println(a +\", \" + b + \", \", + c);      3, 5, 8  Incorrect!    4, 6, 10  Incorrect!    4, 6, 9  Correct!    4, 6, 8  Incorrect!    "
},
{
  "id": "mcq-loop1",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-loop1",
  "type": "Checkpoint",
  "number": "7.1.2",
  "title": "",
  "body": "  Given the following code, when will the while-loop exit?   boolean flag = false; int guess = 0; Scanner input = new Scanner(System.in); while (flag) { System.out.println(\"Guess a number between 0 an 9\"); guess = input.nextInt(); switch (guess) { case 8: flag = !flag; break; default: continue; } } input.close();      When user will input 8.  Correct!    When user will input any number between 0 an 9.  Incorrect!    This loop will never exit.  Incorrect!    It is hard to tell as we do not know what the user will enter.  Incorrect!    "
},
{
  "id": "matching-Integer",
  "level": "2",
  "url": "sec-07-quiz-01.html#matching-Integer",
  "type": "Checkpoint",
  "number": "7.1.3",
  "title": "",
  "body": "  We know that int data type in Java can hold 4 bytes. Based on that how many bytes can the following data type hold? Drag the data type on the left to the correct box on the right.     Integer  4    BigInteger  As long as any String data    8    Depends on the operating system    Depends on Java version    "
},
{
  "id": "mcq-switch",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-switch",
  "type": "Checkpoint",
  "number": "7.1.4",
  "title": "",
  "body": "  Select the statement(s) that will print when following code is executed and user enters 'pm'.   Scanner input = new Scanner(System.in); System.out.println(\"Is it AM or PM\"?); switch (input.next()) { case \"AM\": case \"am\": System.out.println(\"Good morning!\"); case \"PM\": case \"pm\": System.out.prinltn(\"Good evening!\"); default: System.out.println(\"Good bye!\"); } input.close();      Good morning!  Incorrect!    Good evening!  Correct!    Good bye!  Correct!    Nothing will print.  Incorrect!    "
},
{
  "id": "mcq-loop2",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-loop2",
  "type": "Checkpoint",
  "number": "7.1.5",
  "title": "",
  "body": "  What will print when the following loop is executed?   for (int i = 0; ; i++){ System.out.println(i + \" \"); if (i % 2 == 0) break; }      0  Correct!    0 1  Incorrect!    0 1 2  Incorrect!    This is an infinite loop.  Incorrect!    "
},
{
  "id": "mcq-string",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-string",
  "type": "Checkpoint",
  "number": "7.1.6",
  "title": "",
  "body": "  Given the code below, which of the following statements is correct?   public class StringUser { public static void main(String[] args){ String s1 = \"Hello \"; String s2 = \"World\"; s1 = s1.concat(s2); } }      The new string \"Hello World\" will overwrite old string \"Hello\" in the memory.  Incorrect!    s1 will point both to the old \"Hello\" string and \"World\" string.  Incorrect!    A new string \"Hello World\" will be created in memory and s1 will point to this new string.  Correct!    String s2 will be moved next to string s1's location in the memory to make \"Hello World\".  Incorrect!    "
},
{
  "id": "mcq-precision",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-precision",
  "type": "Checkpoint",
  "number": "7.1.7",
  "title": "",
  "body": "  Which of the following provides highest precision when dealing with real numbers?     Primitive type float  Incorrect!    Primitive type double  Incorrect!    Wrapper class Double  Incorrect!    Wrapper class Float  Incorrect!    Wrapper class BigInteger  Incorrect!    Wrapper class BigDecimal  Correct!    "
},
{
  "id": "mcq-statically-typed-2",
  "level": "2",
  "url": "sec-07-quiz-01.html#mcq-statically-typed-2",
  "type": "Checkpoint",
  "number": "7.1.8",
  "title": "",
  "body": "  What does the statement 'Java is a statically typed language' mean?     Java has 'static' as one of its data types  Incorrect!    Java requires 'public static void main(String[] args) in all programs  Incorrect!    Java requires the data-type of variables to be declared before being used  Correct!    Java data types can be changed as long as they are declared static  Incorrect!    "
},
{
  "id": "sec-08-01-classes-and-objects",
  "level": "1",
  "url": "sec-08-01-classes-and-objects.html",
  "type": "Section",
  "number": "8.1",
  "title": "Classes and Objects",
  "body": " Classes and Objects   Learn about what classes and objects are and check your understanding by taking the self-assessment quiz.   Video: Classes and Objects     Which of the following is the correct meaning of the word ‘Class’?     Variable.  Incorrect! Variable could be of any type, and not necessarily a class.    Object  Incorrect! Object is an instance of a class.    Reference data type  Correct! A class is a reference data type, as it provides the type of object whose reference it can hold. For example, String is a class, and when used to declare a variable, it points to an object that holds string data.       Match the output of three print statements given in the code shown below by dragging the correct response from the left column to the box in the right column.   public class Student { String name, id, program; public void enrollStudent(String p) { program = p; } } public class Heinz { public static void main(String[] args) { int numberOfStudents; Student s1 = new Student(); System.out.println(s1.program); \/\/statement 1 s1.enrollStudent(\"MISM\"); System.out.println(s1.program); \/\/statement 2 System.out.println(numberOfStudents); \/\/statement 3 } }      null  statement 1    MISM  statement 2    Will give compile-time error  statement 3    Will give run-time error    0     "
},
{
  "id": "mcq-classes",
  "level": "2",
  "url": "sec-08-01-classes-and-objects.html#mcq-classes",
  "type": "Checkpoint",
  "number": "8.1.1",
  "title": "",
  "body": "  Which of the following is the correct meaning of the word ‘Class’?     Variable.  Incorrect! Variable could be of any type, and not necessarily a class.    Object  Incorrect! Object is an instance of a class.    Reference data type  Correct! A class is a reference data type, as it provides the type of object whose reference it can hold. For example, String is a class, and when used to declare a variable, it points to an object that holds string data.    "
},
{
  "id": "matching-strings",
  "level": "2",
  "url": "sec-08-01-classes-and-objects.html#matching-strings",
  "type": "Checkpoint",
  "number": "8.1.2",
  "title": "",
  "body": "  Match the output of three print statements given in the code shown below by dragging the correct response from the left column to the box in the right column.   public class Student { String name, id, program; public void enrollStudent(String p) { program = p; } } public class Heinz { public static void main(String[] args) { int numberOfStudents; Student s1 = new Student(); System.out.println(s1.program); \/\/statement 1 s1.enrollStudent(\"MISM\"); System.out.println(s1.program); \/\/statement 2 System.out.println(numberOfStudents); \/\/statement 3 } }      null  statement 1    MISM  statement 2    Will give compile-time error  statement 3    Will give run-time error    0    "
},
{
  "id": "sec-08-02-passing-parameters",
  "level": "1",
  "url": "sec-08-02-passing-parameters.html",
  "type": "Section",
  "number": "8.2",
  "title": "Passing Parameters",
  "body": " Passing Parameters   Learn about how Java passes parameters across methods.   Video: Passing Parameters     Match the value of x and y after the code shown below is executed by dragging the correct response from the left column to the box in the right column.   public class Swapper { public static void main(String[] args) { int x = 1, y = 2; swap(x, y); System.out.println(\"x = \" + x); System.out.println(\"y = \" + y); } public static void swap (int x, int y) { int temp = x; x = y; y = temp; } }      1  x    2  y    0       What will be the output of the following program?   class Swapper{ public static void main(String[] args) { int[] values = {1, 2}; swap(values); System.out.print(\"values[0] = \" + values[0]); System.out.print(\" values[1] = \" + values[1]); } public static void swap(int[] values) { int temp = values[0]; values[0] = values[1]; values[1] = temp; } }      values[0] = 1 values[1] = 2  Incorrect! Note that when you invoke swap(values) in the main method, you are passing the memory location of values to the swap method. So the swap method has direct access to the array-elements at that location, and so it can change them.    values[0] = 2 values[1] = 1  Correct! As the swap method gets the reference to the memory location where array elements are stored, it can change them.     "
},
{
  "id": "matching-swapper",
  "level": "2",
  "url": "sec-08-02-passing-parameters.html#matching-swapper",
  "type": "Checkpoint",
  "number": "8.2.1",
  "title": "",
  "body": "  Match the value of x and y after the code shown below is executed by dragging the correct response from the left column to the box in the right column.   public class Swapper { public static void main(String[] args) { int x = 1, y = 2; swap(x, y); System.out.println(\"x = \" + x); System.out.println(\"y = \" + y); } public static void swap (int x, int y) { int temp = x; x = y; y = temp; } }      1  x    2  y    0    "
},
{
  "id": "mcq-swapper",
  "level": "2",
  "url": "sec-08-02-passing-parameters.html#mcq-swapper",
  "type": "Checkpoint",
  "number": "8.2.2",
  "title": "",
  "body": "  What will be the output of the following program?   class Swapper{ public static void main(String[] args) { int[] values = {1, 2}; swap(values); System.out.print(\"values[0] = \" + values[0]); System.out.print(\" values[1] = \" + values[1]); } public static void swap(int[] values) { int temp = values[0]; values[0] = values[1]; values[1] = temp; } }      values[0] = 1 values[1] = 2  Incorrect! Note that when you invoke swap(values) in the main method, you are passing the memory location of values to the swap method. So the swap method has direct access to the array-elements at that location, and so it can change them.    values[0] = 2 values[1] = 1  Correct! As the swap method gets the reference to the memory location where array elements are stored, it can change them.    "
},
{
  "id": "sec-08-03-stack-and-heap",
  "level": "1",
  "url": "sec-08-03-stack-and-heap.html",
  "type": "Section",
  "number": "8.3",
  "title": "Stack and Heap",
  "body": " Stack and Heap   Learn about JVM's internal memory management using stack and heap.   Video: Stack and Heap   "
},
{
  "id": "sec-09-01-handling-text-data",
  "level": "1",
  "url": "sec-09-01-handling-text-data.html",
  "type": "Section",
  "number": "9.1",
  "title": "Handling Text Data",
  "body": " Handling Text Data   Learn how to handle input and output using Scanner and text files.   Video: Handling Text Data     What will be the output of the following program?   Scanner tokens = new Scanner (\"This is a String\"); StringBuilder sb = new StringBuilder(); while (tokens.hasNext()) sb.append(tokens.next()); String[] array = sb.toString().split(\"\\\\s\"); System.out.println(array.length);      1  Correct! Note that while adding tokens to StringBuilder sb, the space-delimiter was not added back into the String, so it will become \"ThisisaString\".    4  Incorrect! Note that while adding tokens to StringBuilder sb, the space-delimiter was not added back into the String, so it will become \"ThisisaString\".    0  Incorrect! While it may seem that the tokens scanner may have consumed all white-spaces as delimiters,it still has one full string that will get added to the array.       What will be the output of the following program?   System.out.printf(\"Integer %d, double %f, some money $%4.2f, string %s%n\", 3.2, 5, 6, \"Hello\");      There is no problem.  Incorrect! Well, there is a problem. Check the data-types of format specifiers and their corresponding data values.    The number of format specifiers (5) do not match the number of values (4)  Incorrect! Actually the number of format specifiers do match, as the fifth specifier %n means a new-line character and doesn't need a value.    The format specifier %d doesn't match with the first value 3.2 as it is not an integer  Correct! The correct format specifier for printing 3.2 would be %f.     "
},
{
  "id": "mcq-stringbuilder",
  "level": "2",
  "url": "sec-09-01-handling-text-data.html#mcq-stringbuilder",
  "type": "Checkpoint",
  "number": "9.1.1",
  "title": "",
  "body": "  What will be the output of the following program?   Scanner tokens = new Scanner (\"This is a String\"); StringBuilder sb = new StringBuilder(); while (tokens.hasNext()) sb.append(tokens.next()); String[] array = sb.toString().split(\"\\\\s\"); System.out.println(array.length);      1  Correct! Note that while adding tokens to StringBuilder sb, the space-delimiter was not added back into the String, so it will become \"ThisisaString\".    4  Incorrect! Note that while adding tokens to StringBuilder sb, the space-delimiter was not added back into the String, so it will become \"ThisisaString\".    0  Incorrect! While it may seem that the tokens scanner may have consumed all white-spaces as delimiters,it still has one full string that will get added to the array.    "
},
{
  "id": "mcq-formatspecifier",
  "level": "2",
  "url": "sec-09-01-handling-text-data.html#mcq-formatspecifier",
  "type": "Checkpoint",
  "number": "9.1.2",
  "title": "",
  "body": "  What will be the output of the following program?   System.out.printf(\"Integer %d, double %f, some money $%4.2f, string %s%n\", 3.2, 5, 6, \"Hello\");      There is no problem.  Incorrect! Well, there is a problem. Check the data-types of format specifiers and their corresponding data values.    The number of format specifiers (5) do not match the number of values (4)  Incorrect! Actually the number of format specifiers do match, as the fifth specifier %n means a new-line character and doesn't need a value.    The format specifier %d doesn't match with the first value 3.2 as it is not an integer  Correct! The correct format specifier for printing 3.2 would be %f.    "
},
{
  "id": "sec-10-lab-02-factorial",
  "level": "1",
  "url": "sec-10-lab-02-factorial.html",
  "type": "Section",
  "number": "10.1",
  "title": "Lab 2",
  "body": " Lab 2  In this lab, you will learn to use reference data type: BigInteger, loops, console input and output, and method overloading.   Problem statement  Write a program that takes an integer input n from the user and calculates factorials of numbers from 1 to n in two ways - first, using int as the data type and second, using BigInteger as the data type.  Factorial rules:  0! = 1  n! = n x (n-1)!  Factorial of a negative number is undetermined. So your program should print 1 whenever a negative number is passed to it.  The list of factorials for n <= 15 is shown below. Notice when n >= 13, n! values differ because int can handle only up to 2,147,483,647 Can you find out at what value of n will n! run out of space if n! is stored in a variable of type ‘long’? . So you need to create a program that uses BigInteger data type to calculate factorials for n >=13.   The console I\/O for all these four scenarios are shown below.   Scenario 1  Enter n 0 Factorial of 0 is 1    Scenario 2  Enter n 1 Factorial of 1 is 1    Scenario 3  Enter n 5 Factorial of 5 is 120    Scenario 4  Enter n 13 Factorial of 13 is 6,227,020,800    Solution Design  The program has one class Factorial that has three methods as shown in the diagram below. The calcFactorial() method is overloaded as one takes int and the other BigInteger as a parameter.   Factorial class diagram   Here is the code file with some starter code to help you get started. Fill in the code where it says \/\/write your code here .  Note that the package name is lab2 .   Factorial.java   package lab2; import java.math.BigInteger; \/**Factorial class calculates factorial of a number of potentially unlimited size. * It has an overloaded calcFactorial method, one with int and the other * with BigInteger as a parameter. * The main method takes user input as a number and then prints its factorial value *\/ public class Factorial { \/\/DO NOT change the method signature int calcFactorial(int n) { \/\/write your code here return 0; \/\/to be replaced with appropriate return statement } \/\/DO NOT change the method signature BigInteger calcFactorial(BigInteger n) { \/\/write your code here return null; \/\/to be replaced with appropriate return statement } public static void main(String[] args) { int n = 0; Factorial factorial = new Factorial(); \/\/write the console I\/O statements here if (n < 13) System.out.printf(\"Factorial of %d is %,d%n\", n, factorial.calcFactorial(n) ); else System.out.printf(\"Factorial of %d is %,d%n\", n, factorial.calcFactorial(BigInteger.valueOf(n))); } }    Test your program with the following JUnit test cases.   Factorial Test Cases   package lab2; import static org.junit.Assert.*; import java.math.BigInteger; import org.junit.Test; public class TestFactorial { Factorial factorial = new Factorial(); @Test public void test1_ZeroFactorial() { assertEquals(\"Test 0!\", 1, factorial.calcFactorial(0)); } @Test public void test2_NegativeFactorial() { assertEquals(\"Test -2!\", 1, factorial.calcFactorial(-2)); } @Test public void test3_LessThan13Factorial() { assertEquals(\"Test 7!\", 5040, factorial.calcFactorial(7)); } @Test public void test4_GreaterThan13Factorial() { assertEquals(\"Test 15!\", \"1307674368000\", factorial.calcFactorial(new BigInteger(\"15\")).toString()); } }     "
},
{
  "id": "lab2",
  "level": "2",
  "url": "sec-10-lab-02-factorial.html#lab2",
  "type": "Listing",
  "number": "10.1.1",
  "title": "Factorial.java",
  "body": " Factorial.java   package lab2; import java.math.BigInteger; \/**Factorial class calculates factorial of a number of potentially unlimited size. * It has an overloaded calcFactorial method, one with int and the other * with BigInteger as a parameter. * The main method takes user input as a number and then prints its factorial value *\/ public class Factorial { \/\/DO NOT change the method signature int calcFactorial(int n) { \/\/write your code here return 0; \/\/to be replaced with appropriate return statement } \/\/DO NOT change the method signature BigInteger calcFactorial(BigInteger n) { \/\/write your code here return null; \/\/to be replaced with appropriate return statement } public static void main(String[] args) { int n = 0; Factorial factorial = new Factorial(); \/\/write the console I\/O statements here if (n < 13) System.out.printf(\"Factorial of %d is %,d%n\", n, factorial.calcFactorial(n) ); else System.out.printf(\"Factorial of %d is %,d%n\", n, factorial.calcFactorial(BigInteger.valueOf(n))); } }   "
},
{
  "id": "lab2-test",
  "level": "2",
  "url": "sec-10-lab-02-factorial.html#lab2-test",
  "type": "Listing",
  "number": "10.1.2",
  "title": "Factorial Test Cases",
  "body": " Factorial Test Cases   package lab2; import static org.junit.Assert.*; import java.math.BigInteger; import org.junit.Test; public class TestFactorial { Factorial factorial = new Factorial(); @Test public void test1_ZeroFactorial() { assertEquals(\"Test 0!\", 1, factorial.calcFactorial(0)); } @Test public void test2_NegativeFactorial() { assertEquals(\"Test -2!\", 1, factorial.calcFactorial(-2)); } @Test public void test3_LessThan13Factorial() { assertEquals(\"Test 7!\", 5040, factorial.calcFactorial(7)); } @Test public void test4_GreaterThan13Factorial() { assertEquals(\"Test 15!\", \"1307674368000\", factorial.calcFactorial(new BigInteger(\"15\")).toString()); } }   "
},
{
  "id": "sec-11-quiz-02",
  "level": "1",
  "url": "sec-11-quiz-02.html",
  "type": "Section",
  "number": "11.1",
  "title": "Quiz 2",
  "body": " Quiz 2    Which of the following components of a class store the ‘state’ of the object?     Member variables  Correct!    Methods  Incorrect!    Variables declared inside a method  Inorrect!       What will be the printed output of the code given below?   public class SomeClass { public static void main(String[] args) { String[] names = {\"abc\", \"xyz\"}; SomeClass sc = new SomeClass(); sc.someMethod(names); for (String s : names) System.out.println(s + \" \"); } void someMethod(String[] names) { String[] newNames = {\"def\", \"ghi\"}; names = newNames; } }      abc xyz  Correct!    def ghi  Incorrect!    abc xyz def ghi  Incorrect!       I want to overload the calculateInterest() method in my BankAccount class as shown in the code below. However, I am getting compilation error that says Duplicate method calculateInterest(float) in type BankAccount . What changes do I need to make to correctly apply method overloading??   public class BankAccount { public float calculateInterest(float amount) { \/\/some code } public void calculateInterest(float amount) { \/\/some code } }      Make the return type of the method same for both.  Incorrect!    Change the number or type of method parameters in one of them.  Correct!    Change the method name.  Incorrect!       What would be the output of the code shown below?   public class NameSorter { public static void main(String[] args) { String[] names = {\"Dave\", \"Bob\", \"Peter\"}; sorter(names); for (String s: names) System.out.print(s + \", \"); } public static void sorter(String[] strings) { Arrays.sort(strings); } }      Bob, Dave, Peter  Correct!    Dave, Bob, Peter  Incorrect!    Peter, Dave, Bob  Incorrect!    Bob, Peter, Dave  Incorrect!       What is the output of this program? Assume the line breaks in the output as needed.   public class Greeter { public static void main(String[] args) { String[] greetings = new String[3]; for (String s: greetings) { System.out.println(s); System.out.prinltn(\"Length of this greeting is \" + s.length()); } } }       null  Exception in thread main java.lang.NullPointedException   Correct!     null  null  null   Incorrect!    0  Incorrect!    The program won't compile.  Incorrect!       What is the output of this program?   public class NameGreeter { public static void main(String[] args) { NameGreeter ng = new NameGreeter(); System.out.println(ng.sayHello(\"Sam\", \"Smith\")); } String sayHello(String firstNAme) { return \"Hello \" + firstName; } String sayHello(String firstName, String lastName) { return \"Hello\" + firstName + \" \" + lastName; } String sayHello() { return \"Hello there!\"; } }       Hello there!   Incorrect!     Hello Sam   Incorrect!    Hello Sam Smith  Correct!    This will give an error.  Incorrect!     "
},
{
  "id": "mcq-state",
  "level": "2",
  "url": "sec-11-quiz-02.html#mcq-state",
  "type": "Checkpoint",
  "number": "11.1.1",
  "title": "",
  "body": "  Which of the following components of a class store the ‘state’ of the object?     Member variables  Correct!    Methods  Incorrect!    Variables declared inside a method  Inorrect!    "
},
{
  "id": "mcq-names",
  "level": "2",
  "url": "sec-11-quiz-02.html#mcq-names",
  "type": "Checkpoint",
  "number": "11.1.2",
  "title": "",
  "body": "  What will be the printed output of the code given below?   public class SomeClass { public static void main(String[] args) { String[] names = {\"abc\", \"xyz\"}; SomeClass sc = new SomeClass(); sc.someMethod(names); for (String s : names) System.out.println(s + \" \"); } void someMethod(String[] names) { String[] newNames = {\"def\", \"ghi\"}; names = newNames; } }      abc xyz  Correct!    def ghi  Incorrect!    abc xyz def ghi  Incorrect!    "
},
{
  "id": "mcq-overloading",
  "level": "2",
  "url": "sec-11-quiz-02.html#mcq-overloading",
  "type": "Checkpoint",
  "number": "11.1.3",
  "title": "",
  "body": "  I want to overload the calculateInterest() method in my BankAccount class as shown in the code below. However, I am getting compilation error that says Duplicate method calculateInterest(float) in type BankAccount . What changes do I need to make to correctly apply method overloading??   public class BankAccount { public float calculateInterest(float amount) { \/\/some code } public void calculateInterest(float amount) { \/\/some code } }      Make the return type of the method same for both.  Incorrect!    Change the number or type of method parameters in one of them.  Correct!    Change the method name.  Incorrect!    "
},
{
  "id": "mcq-namesorter",
  "level": "2",
  "url": "sec-11-quiz-02.html#mcq-namesorter",
  "type": "Checkpoint",
  "number": "11.1.4",
  "title": "",
  "body": "  What would be the output of the code shown below?   public class NameSorter { public static void main(String[] args) { String[] names = {\"Dave\", \"Bob\", \"Peter\"}; sorter(names); for (String s: names) System.out.print(s + \", \"); } public static void sorter(String[] strings) { Arrays.sort(strings); } }      Bob, Dave, Peter  Correct!    Dave, Bob, Peter  Incorrect!    Peter, Dave, Bob  Incorrect!    Bob, Peter, Dave  Incorrect!    "
},
{
  "id": "mcq-greeter",
  "level": "2",
  "url": "sec-11-quiz-02.html#mcq-greeter",
  "type": "Checkpoint",
  "number": "11.1.5",
  "title": "",
  "body": "  What is the output of this program? Assume the line breaks in the output as needed.   public class Greeter { public static void main(String[] args) { String[] greetings = new String[3]; for (String s: greetings) { System.out.println(s); System.out.prinltn(\"Length of this greeting is \" + s.length()); } } }       null  Exception in thread main java.lang.NullPointedException   Correct!     null  null  null   Incorrect!    0  Incorrect!    The program won't compile.  Incorrect!    "
},
{
  "id": "mcq-namegreeter",
  "level": "2",
  "url": "sec-11-quiz-02.html#mcq-namegreeter",
  "type": "Checkpoint",
  "number": "11.1.6",
  "title": "",
  "body": "  What is the output of this program?   public class NameGreeter { public static void main(String[] args) { NameGreeter ng = new NameGreeter(); System.out.println(ng.sayHello(\"Sam\", \"Smith\")); } String sayHello(String firstNAme) { return \"Hello \" + firstName; } String sayHello(String firstName, String lastName) { return \"Hello\" + firstName + \" \" + lastName; } String sayHello() { return \"Hello there!\"; } }       Hello there!   Incorrect!     Hello Sam   Incorrect!    Hello Sam Smith  Correct!    This will give an error.  Incorrect!    "
},
{
  "id": "sec-12-01-inheritance",
  "level": "1",
  "url": "sec-12-01-inheritance.html",
  "type": "Section",
  "number": "12.1",
  "title": "Inheritance",
  "body": " Inheritance   Learn the first object oriented principle - Inheritance.   Video: Inheritance     What does the statement ‘Java doesn’t support multiple-inheritance’ mean?     A class can have only one child class.  Incorrect! A class can have as many children as needed.    A class can have only one parent class.  Correct! Java allows a class to have either zero or only one parent.    Multiple classes cannot inherit from the same parent.  Incorrect! As one class can have many children, many classes can inherit from one class.       What will be the output of the following program?   public class BankAccount { String ownerID; double accountBalance; public void deposit(double amount) { accountBalance += amount; } public void withdraw(double amount) { accountBalance -= amount; } } public class SavingAccount extends BankAccount { public void calculateInterest() { accountBalance *= 1.05; } } public class Bank { public static void main(String[] args) { SavingAccount saver = new SavingAccount(); saver.accountBalance = 100; saver.deposit(10); System.out.println(saver.accountBalance); } }      10  Incorrect! Notice that accountBalance is first initialized with 100 before 10 is deposited.    110  Correct! The accountBalance is first initialized with 100 and then10 is deposited.    0  Incorrect! Notice that accountBalance is first initialized with 100 and then 10 is deposited.    105  Incorrect! Notice that accountBalance is first initialized with 100 and then 10 is deposited.    It will throw an error.  Incorrect! This program doesn't have any problem that could lead to an error.     "
},
{
  "id": "mcq-multipleinheritance",
  "level": "2",
  "url": "sec-12-01-inheritance.html#mcq-multipleinheritance",
  "type": "Checkpoint",
  "number": "12.1.1",
  "title": "",
  "body": "  What does the statement ‘Java doesn’t support multiple-inheritance’ mean?     A class can have only one child class.  Incorrect! A class can have as many children as needed.    A class can have only one parent class.  Correct! Java allows a class to have either zero or only one parent.    Multiple classes cannot inherit from the same parent.  Incorrect! As one class can have many children, many classes can inherit from one class.    "
},
{
  "id": "mcq-inheritance",
  "level": "2",
  "url": "sec-12-01-inheritance.html#mcq-inheritance",
  "type": "Checkpoint",
  "number": "12.1.2",
  "title": "",
  "body": "  What will be the output of the following program?   public class BankAccount { String ownerID; double accountBalance; public void deposit(double amount) { accountBalance += amount; } public void withdraw(double amount) { accountBalance -= amount; } } public class SavingAccount extends BankAccount { public void calculateInterest() { accountBalance *= 1.05; } } public class Bank { public static void main(String[] args) { SavingAccount saver = new SavingAccount(); saver.accountBalance = 100; saver.deposit(10); System.out.println(saver.accountBalance); } }      10  Incorrect! Notice that accountBalance is first initialized with 100 before 10 is deposited.    110  Correct! The accountBalance is first initialized with 100 and then10 is deposited.    0  Incorrect! Notice that accountBalance is first initialized with 100 and then 10 is deposited.    105  Incorrect! Notice that accountBalance is first initialized with 100 and then 10 is deposited.    It will throw an error.  Incorrect! This program doesn't have any problem that could lead to an error.    "
},
{
  "id": "sec-12-02-abstract-classes",
  "level": "1",
  "url": "sec-12-02-abstract-classes.html",
  "type": "Section",
  "number": "12.2",
  "title": "Abstract Classes",
  "body": " Abstract Classes   Learn what abstract classes are and their benefits.   Video: Abstract Classes     I have the following class structure. I want to move calculateInterest() method to BankAccount class so that all types of accounts that inherit from it implement this method. However, I do not want to implement this method in the BankAccount class as all types of accounts calculate interest differently. Which of the following things need to be done to make this happen? There may be more than one correct option.   Factorial class diagram      Make BankAccount class as abstract.  Correct! That way you won't be forced to implement the calculateIntetrest() method.    Make SavingsAccount class as abstract.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class.    Make CheckingAccount class as abstract.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class.    Make calculateInterest() an abstract method in BankAccount class.  Correct! That way you won't be forced to implement the calculateIntetrest() method.    Make calculateInterest() an abstract method in SavingsAccount class.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class. Moreover, SavingsAccount class will then also have to be declared as abstract.    Make calculateInterest() an abstract method in CheckingAccount class.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class. Moreover, CheckingAccount class will then also have to be declared as abstract.       Given the code shown below, the line number in the code that will give an error is:   abstract class BankAccount { abstract float calculateInterest(); } class SavingAccount extends BankAccount { float calculateInterest() { \/\/some code } } class Bank { public static void main(String[] args) { BankAccount bankAccount = new BankAccount(); SavingAccount savingAccount = new SavingAccount(); } }         Correct! An abstract class cannot be instantiated.       "
},
{
  "id": "mcq-bankaccount1",
  "level": "2",
  "url": "sec-12-02-abstract-classes.html#mcq-bankaccount1",
  "type": "Checkpoint",
  "number": "12.2.1",
  "title": "",
  "body": "  I have the following class structure. I want to move calculateInterest() method to BankAccount class so that all types of accounts that inherit from it implement this method. However, I do not want to implement this method in the BankAccount class as all types of accounts calculate interest differently. Which of the following things need to be done to make this happen? There may be more than one correct option.   Factorial class diagram      Make BankAccount class as abstract.  Correct! That way you won't be forced to implement the calculateIntetrest() method.    Make SavingsAccount class as abstract.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class.    Make CheckingAccount class as abstract.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class.    Make calculateInterest() an abstract method in BankAccount class.  Correct! That way you won't be forced to implement the calculateIntetrest() method.    Make calculateInterest() an abstract method in SavingsAccount class.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class. Moreover, SavingsAccount class will then also have to be declared as abstract.    Make calculateInterest() an abstract method in CheckingAccount class.  Incorrect! That doesn't solve our problem, and will stop us from instantiating this class. Moreover, CheckingAccount class will then also have to be declared as abstract.    "
},
{
  "id": "mcq-bankaccount2",
  "level": "2",
  "url": "sec-12-02-abstract-classes.html#mcq-bankaccount2",
  "type": "Checkpoint",
  "number": "12.2.2",
  "title": "",
  "body": "  Given the code shown below, the line number in the code that will give an error is:   abstract class BankAccount { abstract float calculateInterest(); } class SavingAccount extends BankAccount { float calculateInterest() { \/\/some code } } class Bank { public static void main(String[] args) { BankAccount bankAccount = new BankAccount(); SavingAccount savingAccount = new SavingAccount(); } }         Correct! An abstract class cannot be instantiated.      "
},
{
  "id": "sec-12-03-constructors",
  "level": "1",
  "url": "sec-12-03-constructors.html",
  "type": "Section",
  "number": "12.3",
  "title": "Constructors",
  "body": " Constructors   Learn how constructors create objects from a class.   Video: Constructors     In a class named Box, which of the following is the default constructor?      A method with any name and no parameters.    Incorrect! A constructor has the same name as the class name. So it should be Box().      A method with Box as its name and no parameters.    Correct! Constructors have same name as the class name, and default constructors have no arguments, so it will be method Box().      A method with Box as its name and any number of parameters.    Incorrect! While the name Box is correct, a default constructor has no parameters. So it will be the method Box().        In a class named BankAccount, I have defined a method BankAccount(). Another class SavingsAccount inherits from BankAccount class. What must I do in SavingsAccount class?      I must define a default constructor for SavingsAccount class which invokes BankAccount’s default constructor    Incorrect! If the super-class has a default constructor (implicit or explicit), it gets automatically invoked in the child's constructor.      Any constructor in SavingsAccount class must invoke BankAccount’s default constructor.    Incorrect! If the super-class has a default constructor (implicit or explicit), it gets automatically invoked in the child's constructor.      Nothing specifically required in SavingsAccount class.    Correct! If the super-class has a default constructor (implicit or explicit), it gets automatically invoked in the child's constructor.      "
},
{
  "id": "mcq-box",
  "level": "2",
  "url": "sec-12-03-constructors.html#mcq-box",
  "type": "Checkpoint",
  "number": "12.3.1",
  "title": "",
  "body": "  In a class named Box, which of the following is the default constructor?      A method with any name and no parameters.    Incorrect! A constructor has the same name as the class name. So it should be Box().      A method with Box as its name and no parameters.    Correct! Constructors have same name as the class name, and default constructors have no arguments, so it will be method Box().      A method with Box as its name and any number of parameters.    Incorrect! While the name Box is correct, a default constructor has no parameters. So it will be the method Box().     "
},
{
  "id": "mcq-constructor",
  "level": "2",
  "url": "sec-12-03-constructors.html#mcq-constructor",
  "type": "Checkpoint",
  "number": "12.3.2",
  "title": "",
  "body": "  In a class named BankAccount, I have defined a method BankAccount(). Another class SavingsAccount inherits from BankAccount class. What must I do in SavingsAccount class?      I must define a default constructor for SavingsAccount class which invokes BankAccount’s default constructor    Incorrect! If the super-class has a default constructor (implicit or explicit), it gets automatically invoked in the child's constructor.      Any constructor in SavingsAccount class must invoke BankAccount’s default constructor.    Incorrect! If the super-class has a default constructor (implicit or explicit), it gets automatically invoked in the child's constructor.      Nothing specifically required in SavingsAccount class.    Correct! If the super-class has a default constructor (implicit or explicit), it gets automatically invoked in the child's constructor.     "
},
{
  "id": "sec-13-lab-03-docAnalyst",
  "level": "1",
  "url": "sec-13-lab-03-docAnalyst.html",
  "type": "Section",
  "number": "13.1",
  "title": "Lab 3",
  "body": " Lab 3  In this lab, you will learn to use   Inheritance and composition  Method overriding >  Abstract and concrete classes  Handling text-files    Problem statement  Write a program that takes the name of a text file from the user. If the file is a regular text file (e.g. sample.txt), it prints its word count (Scenario 1). If it is a CSV (comma separated values) file arranged in rows and columns (e.g., books.csv), then it prints the number of rows and columns in it (Scenario 2).  Assume that the regular text file has whitespace as the word delimiter, and that the CSV file has all rows with equals number of columns (or commas).    Text in sample.txt  This is a sample file. This file will be used to test the word-count, text-search, and text-replace features in Text Editor program's first version.   Download the sample.txt for this lab.    Text in books.csv  Good to Great, Jim Collins, 300, Harper Business Outliers, Malcolm Gladwell, 336, Back Bay Books Blink, Malcolm Gladwell, 296, Back Bay Books The 7 Habits of Highly Effective People, Stephen Covey, 432, Simon \\& Schuster Core Java Volume 1, Cay S. Horstmann and Gary Cornell, 836, Prentice Hall Core Java Volume 2, Cay S. Horstmann and Gary Cornell, 1152, Prentice Hall  Download the books.csv for this lab.    Scenario 1  Enter file name sample.txt This file has 24 words    Scenario 2  Enter file name books.csv books.csv has 6 rows and 4 columns    Solution Design  The program has four classes as shown below. DocAnalyst uses RegularDoc and CSVDoc that extend Document class. Document is an abstract class with one abstract method collectDocInfo(). Note that while the class diagram shows an Aggregation relationship, no member variables of RegularDoc or CSVDoc are shown in DocAnalyst. You may create them as member variables or just as local variables in main() method.   Factorial class diagram    Class and method descriptions    Class  Method \/ Variable  Description    Document  filename  This variable has the filename entered by the user. It is initialized in the Document’s constructor.    Document  fileContent  This variable has content of the file read in the method readFile()    Document  Document()  Constructor that initializes the member variable filename    Document  readFile()  Opens the file with ‘filename’ and reads its contents into fileContent    Document  collectDocInfo()  Abstract method to be implemented by child classes    RegularDoc  wordCount  Stores the number of words in the file. Assume the whitespace is the word delimiter    RegularDoc  RegularDoc(filename)  Constructor that invokes the parent constructor    RegularDoc  collectDocInfo()  Uses the parent’s fileContent to count the number of words. Stores this value in member variable wordCount    CSVDoc  rowCount  Stores the number of rows in the document. Assume that each row is separated by a newline character \\n    CSVDoc  columnCount  Stores the number of columns in each row. Assume that each row has same number of columns, and each column is separated by a comma    CSVDoc  CSVDoc(filename)  Constructor that invokes the parent constructor    CSVDoc  collectDocInfo()  Uses the parent’s fileContent to count the number of rows and columns. Stores these values in the member variables rowCount and columnCount    DocAnalyst  main()   Gets the program started, takes filename input from user, and depending on whether the file is a csv file (with extension .csv) or a regular file (any other extension), it instantiates the appropriate class. It then invokes the object’s readFile() and collectDocInfo() methods. Finally it prints the word count or row\/column count depending on the file type.   Hint: To find whether the filename entered by user is a .csv, one option is to use the String method .endsWith()       Here is the Document.java file with some starter code to help you get started. Fill in the code where it says \/\/write your code here . Create all other files as needed.   Note that the package name is lab3 .    Document.java   package lab3; import java.io.File; import java.io.FileNotFoundException; import java.util.Scanner; abstract class Document { String filename; \/\/stores file name provided in the constructor StringBuilder fileContent = new StringBuilder(); Document(String filename) { this.filename = filename; } \/**readFile() method takes Document's filename and opens the file. * Then it reads its contents into fileContent StringBuilder. * It preserves the newline breaks in the content. *\/ void readFile() { File file = new File(filename); try { Scanner input = new Scanner(file); while (input.hasNextLine()) { fileContent.append(input.nextLine() + \"\\n\"); } input.close(); } catch (FileNotFoundException e) { e.printStackTrace(); } } \/**collectDocInfo() to be implemented by child classes *\/ abstract void collectDocInfo(); }    Test your code with the test cases listed below.   Document   package lab3; import static org.junit.Assert.*; import org.junit.Before; import org.junit.Test; public class TestDocs { DocAnalyst docAnalyst; CSVDoc csvDoc = new CSVDoc(\"books.csv\"); RegularDoc regularDoc = new RegularDoc(\"sample.txt\"); @Before public void setUp() throws Exception { docAnalyst = new DocAnalyst(); csvDoc.readFile(); csvDoc.collectDocInfo(); regularDoc.readFile(); regularDoc.collectDocInfo(); } @Test public void test1_csvRowCount() { assertEquals(\"Test csv row count\", 6, csvDoc.rowCount); } @Test public void test2_csvColumnCount() { assertEquals(\"Test csv column count\", 4, csvDoc.columnCount); } @Test public void test3_regularWordCount() { assertEquals(\"Test regular word count\", 24, regularDoc.wordCount); } }    "
},
{
  "id": "sec-13-lab-03-docAnalyst-9-4",
  "level": "2",
  "url": "sec-13-lab-03-docAnalyst.html#sec-13-lab-03-docAnalyst-9-4",
  "type": "Table",
  "number": "13.1.1",
  "title": "Class and method descriptions",
  "body": " Class and method descriptions    Class  Method \/ Variable  Description    Document  filename  This variable has the filename entered by the user. It is initialized in the Document’s constructor.    Document  fileContent  This variable has content of the file read in the method readFile()    Document  Document()  Constructor that initializes the member variable filename    Document  readFile()  Opens the file with ‘filename’ and reads its contents into fileContent    Document  collectDocInfo()  Abstract method to be implemented by child classes    RegularDoc  wordCount  Stores the number of words in the file. Assume the whitespace is the word delimiter    RegularDoc  RegularDoc(filename)  Constructor that invokes the parent constructor    RegularDoc  collectDocInfo()  Uses the parent’s fileContent to count the number of words. Stores this value in member variable wordCount    CSVDoc  rowCount  Stores the number of rows in the document. Assume that each row is separated by a newline character \\n    CSVDoc  columnCount  Stores the number of columns in each row. Assume that each row has same number of columns, and each column is separated by a comma    CSVDoc  CSVDoc(filename)  Constructor that invokes the parent constructor    CSVDoc  collectDocInfo()  Uses the parent’s fileContent to count the number of rows and columns. Stores these values in the member variables rowCount and columnCount    DocAnalyst  main()   Gets the program started, takes filename input from user, and depending on whether the file is a csv file (with extension .csv) or a regular file (any other extension), it instantiates the appropriate class. It then invokes the object’s readFile() and collectDocInfo() methods. Finally it prints the word count or row\/column count depending on the file type.   Hint: To find whether the filename entered by user is a .csv, one option is to use the String method .endsWith()      "
},
{
  "id": "lab3",
  "level": "2",
  "url": "sec-13-lab-03-docAnalyst.html#lab3",
  "type": "Listing",
  "number": "13.1.2",
  "title": "Document.java",
  "body": " Document.java   package lab3; import java.io.File; import java.io.FileNotFoundException; import java.util.Scanner; abstract class Document { String filename; \/\/stores file name provided in the constructor StringBuilder fileContent = new StringBuilder(); Document(String filename) { this.filename = filename; } \/**readFile() method takes Document's filename and opens the file. * Then it reads its contents into fileContent StringBuilder. * It preserves the newline breaks in the content. *\/ void readFile() { File file = new File(filename); try { Scanner input = new Scanner(file); while (input.hasNextLine()) { fileContent.append(input.nextLine() + \"\\n\"); } input.close(); } catch (FileNotFoundException e) { e.printStackTrace(); } } \/**collectDocInfo() to be implemented by child classes *\/ abstract void collectDocInfo(); }   "
},
{
  "id": "lab3-test",
  "level": "2",
  "url": "sec-13-lab-03-docAnalyst.html#lab3-test",
  "type": "Listing",
  "number": "13.1.3",
  "title": "Document",
  "body": " Document   package lab3; import static org.junit.Assert.*; import org.junit.Before; import org.junit.Test; public class TestDocs { DocAnalyst docAnalyst; CSVDoc csvDoc = new CSVDoc(\"books.csv\"); RegularDoc regularDoc = new RegularDoc(\"sample.txt\"); @Before public void setUp() throws Exception { docAnalyst = new DocAnalyst(); csvDoc.readFile(); csvDoc.collectDocInfo(); regularDoc.readFile(); regularDoc.collectDocInfo(); } @Test public void test1_csvRowCount() { assertEquals(\"Test csv row count\", 6, csvDoc.rowCount); } @Test public void test2_csvColumnCount() { assertEquals(\"Test csv column count\", 4, csvDoc.columnCount); } @Test public void test3_regularWordCount() { assertEquals(\"Test regular word count\", 24, regularDoc.wordCount); } }   "
},
{
  "id": "backmatter-2",
  "level": "1",
  "url": "backmatter-2.html",
  "type": "Copyright",
  "number": "",
  "title": "Copyright",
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
