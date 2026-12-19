var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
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
  "id": "sec-01-01-main-method",
  "level": "1",
  "url": "sec-01-01-main-method.html",
  "type": "Section",
  "number": "1.1",
  "title": "The main method",
  "body": " The main method  Video: The main method   "
},
{
  "id": "sec-02-01-primitives",
  "level": "1",
  "url": "sec-02-01-primitives.html",
  "type": "Section",
  "number": "2.1",
  "title": "Primitive Data Types",
  "body": " Primitive Data Types  Video: Primitive Data Types     Match the data type with its correct category. Integral here means whole numbers whereas Floating means numbers with fractions.     int  byte  short  long  Integral    float  double  Floating    Text    Reference       When porting a Java program from one platform (say Windows) to another (say Unix), what needs to be done about data types?     If data type sizes are different for the new platform, then the program may need some modifications.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    Nothing needs to be done as JVM will take care of data-type differences.  Correct! JVM takes care of converting to the underlying operating system's data types.    Java written for one platform cannot be run on any other platform.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    None of the above.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.      Interactive Java Example   public class HelloWorld { public static void main(String[] args) { System.out.println(\"Hello, Java!\"); } }    "
},
{
  "id": "matching-datatype-1",
  "level": "2",
  "url": "sec-02-01-primitives.html#matching-datatype-1",
  "type": "Checkpoint",
  "number": "2.1.1",
  "title": "",
  "body": "  Match the data type with its correct category. Integral here means whole numbers whereas Floating means numbers with fractions.     int  byte  short  long  Integral    float  double  Floating    Text    Reference    "
},
{
  "id": "mcq-platform",
  "level": "2",
  "url": "sec-02-01-primitives.html#mcq-platform",
  "type": "Checkpoint",
  "number": "2.1.2",
  "title": "",
  "body": "  When porting a Java program from one platform (say Windows) to another (say Unix), what needs to be done about data types?     If data type sizes are different for the new platform, then the program may need some modifications.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    Nothing needs to be done as JVM will take care of data-type differences.  Correct! JVM takes care of converting to the underlying operating system's data types.    Java written for one platform cannot be run on any other platform.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    None of the above.  Incorrect! Remember, Java is 'write once, run anywhere' because JVM takes care of data-type related issues.    "
},
{
  "id": "java-demo-1",
  "level": "2",
  "url": "sec-02-01-primitives.html#java-demo-1",
  "type": "Listing",
  "number": "2.1.3",
  "title": "Interactive Java Example",
  "body": " Interactive Java Example   public class HelloWorld { public static void main(String[] args) { System.out.println(\"Hello, Java!\"); } }   "
},
{
  "id": "sec-02-02-type-conversions",
  "level": "1",
  "url": "sec-02-02-type-conversions.html",
  "type": "Section",
  "number": "2.2",
  "title": "Type Conversions",
  "body": " Type Conversions  Video: Type Conversions   "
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
