// Complete Java Learning Content
const JAVA_CONTENT = {
    introduction: {
        id: 'introduction',
        title: 'Introduction to Java',
        subtitle: 'What is Java and why learn it?',
        content: `
            <h2>What is Java?</h2>
            <p>Java is a powerful, object-oriented programming language created by James Gosling at Sun Microsystems in 1995. It was designed with the principle of "Write Once, Run Anywhere" (WORA), meaning compiled Java code can run on any platform that supports Java without recompilation. Java is one of the most widely used programming languages in the world, powering enterprise applications, Android apps, web servers, and embedded systems.</p>
            
            <h2>Key Features of Java</h2>
            <ul>
                <li><strong>Platform Independent:</strong> Java source code compiles to bytecode (.class files) that runs on the Java Virtual Machine (JVM). The same bytecode runs identically on Windows, Mac, Linux, and any platform with a JVM.</li>
                <li><strong>Object-Oriented:</strong> Java is built around objects and classes. Everything (except primitives) is an object, promoting modular, reusable, and maintainable code.</li>
                <li><strong>Secure:</strong> No explicit pointers, automatic bounds checking, bytecode verification, and a security manager prevent many common vulnerabilities.</li>
                <li><strong>Robust:</strong> Strong static typing catches errors at compile time. Exception handling manages runtime errors. Garbage collection automatically frees memory.</li>
                <li><strong>Multithreaded:</strong> Built-in support for concurrent programming with threads, enabling responsive applications.</li>
            </ul>
            
            <h2>Java Program Structure</h2>
            <p>Every Java application must have at least one class with a <code>main</code> method. The JVM looks for <code>public static void main(String[] args)</code> as the entry point. The filename must match the public class name exactly (e.g., HelloWorld.java for class HelloWorld).</p>
            
            <h2>Essential Methods</h2>
            <ul>
                <li><code>System.out.println(String x)</code> - Prints a string followed by a newline to the console</li>
                <li><code>System.out.print(String x)</code> - Prints a string without a newline</li>
                <li><code>System.out.printf(String format, Object... args)</code> - Formatted output (like C's printf)</li>
            </ul>
            
            <h2>Your First Java Program</h2>
            <p>Here's the classic "Hello World" program. Study the structure: class declaration, main method signature, and the println call.</p>
        `,
        examples: [
            {
                code: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
                caption: 'Save as HelloWorld.java - the filename must match the class name exactly.'
            }
        ],
        exercises: [
            {
                question: 'Modify the Hello World program to print your name on a separate line.',
                starter: 'System.out.println("Hello, World!");',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
                solution: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("My name is [Your Name]");
    }
}`,
                explanation: 'You can call System.out.println() multiple times. Each call prints on a new line. Replace [Your Name] with your actual name.'
            },
            {
                question: 'Use System.out.printf() to print a formatted string. Print "Price: $19.99" using printf with a double variable.',
                starter: 'double price = 19.99;',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        double price = 19.99;
        System.out.printf("Price: $%.2f%n", price);
    }
}`,
                solution: `double price = 19.99;
System.out.printf("Price: $%.2f%n", price);`,
                explanation: 'printf uses format specifiers: %f for float/double, %.2f for 2 decimal places, %n for newline. The format string is the first argument.'
            },
            {
                question: 'Create a program that prints three lines: your name, your age, and your favorite programming language.',
                starter: '// Your code here',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        System.out.println("Name: Alice");
        System.out.println("Age: 25");
        System.out.println("Favorite: Java");
    }
}`,
                solution: `System.out.println("Name: Alice");
System.out.println("Age: 25");
System.out.println("Favorite: Java");`,
                explanation: 'Use three separate println() calls. Each prints one line. Customize the strings with your own information.'
            }
        ]
    },
    variables: {
        id: 'variables',
        title: 'Variables and Data Types',
        subtitle: 'Storing and managing data in Java',
        content: `
            <h2>What are Variables?</h2>
            <p>Variables are named storage locations in memory that hold values. In Java, every variable must be declared with a specific data type before use. Java is statically typed—the type is checked at compile time. Variable names must start with a letter, underscore, or dollar sign, and can contain letters, digits, underscores, and dollar signs.</p>
            
            <h2>Primitive Data Types</h2>
            <p>Java has 8 primitive types that store simple values directly in memory. Primitives have default values when used as class fields (0, 0.0, false, '\\u0000').</p>
            <ul>
                <li><strong>byte:</strong> 8-bit signed integer (-128 to 127). Use for small numbers to save memory.</li>
                <li><strong>short:</strong> 16-bit signed integer (-32,768 to 32,767). Rarely used.</li>
                <li><strong>int:</strong> 32-bit signed integer (±2 billion). Most common for whole numbers. Literal: 42</li>
                <li><strong>long:</strong> 64-bit signed integer. Use L suffix: 1234567890L</li>
                <li><strong>float:</strong> 32-bit IEEE 754 decimal. Use f suffix: 3.14f. Less precise than double.</li>
                <li><strong>double:</strong> 64-bit IEEE 754 decimal. Default for decimals. Literal: 3.14</li>
                <li><strong>char:</strong> 16-bit Unicode character. Single quotes: 'A'. Range: 0-65535</li>
                <li><strong>boolean:</strong> true or false only. No numeric conversion.</li>
            </ul>
            
            <h2>Reference Types</h2>
            <p>Reference types (String, arrays, objects) store references (memory addresses) to objects. The default value is null. String is a special reference type with literal syntax: "hello".</p>
            
            <h2>Type Conversion</h2>
            <p><strong>Widening:</strong> Automatic (byte→short→int→long→float→double). <strong>Narrowing:</strong> Requires explicit cast: (int) 3.14. <strong>Wrapper classes:</strong> Integer, Double, Boolean etc. for primitives—use Integer.parseInt("123") to convert String to int.</p>
        `,
        examples: [
            {
                code: `int age = 25;
double price = 19.99;
char grade = 'A';
boolean isActive = true;
String name = "Alice";`,
                caption: 'Variable declaration and initialization'
            }
        ],
        exercises: [
            {
                question: 'Declare variables to store: a student\'s GPA (3.85), their year (2024), and whether they are enrolled (true).',
                starter: '// Your declarations here',
                solution: `double gpa = 3.85;
int year = 2024;
boolean isEnrolled = true;`,
                explanation: 'Use double for GPA (decimal), int for year (whole number), and boolean for enrollment status.'
            },
            {
                question: 'Declare a long variable for a large number (e.g., world population 8000000000L) and a char for a grade. Print both.',
                starter: '// Your declarations here',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        long population = 8000000000L;
        char grade = 'A';
        System.out.println("Population: " + population);
        System.out.println("Grade: " + grade);
    }
}`,
                solution: `long population = 8000000000L;
char grade = 'A';
System.out.println("Population: " + population);
System.out.println("Grade: " + grade);`,
                explanation: 'Use L suffix for long literals. char uses single quotes. The + operator concatenates strings with other types.'
            },
            {
                question: 'Use Integer.parseInt() to convert the String "42" to an int, then print it multiplied by 2.',
                starter: 'String numStr = "42";',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        String numStr = "42";
        int num = Integer.parseInt(numStr);
        System.out.println(num * 2);
    }
}`,
                solution: `String numStr = "42";
int num = Integer.parseInt(numStr);
System.out.println(num * 2);  // 84`,
                explanation: 'Integer.parseInt(String) converts a String to int. Throws NumberFormatException if invalid.'
            }
        ]
    },
    operators: {
        id: 'operators',
        title: 'Operators',
        subtitle: 'Performing operations on data',
        content: `
            <h2>Arithmetic Operators</h2>
            <ul>
                <li><code>+</code> Addition. Also concatenates Strings.</li>
                <li><code>-</code> Subtraction</li>
                <li><code>*</code> Multiplication</li>
                <li><code>/</code> Division. Integer division truncates (5/2=2).</li>
                <li><code>%</code> Modulus - remainder after division (5%2=1).</li>
            </ul>
            
            <h2>Comparison Operators</h2>
            <p>Return boolean. For objects use equals(), not == (== compares references).</p>
            <ul>
                <li><code>==</code> Equal (same value for primitives)</li>
                <li><code>!=</code> Not equal</li>
                <li><code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code> Greater, less, greater-or-equal, less-or-equal</li>
            </ul>
            
            <h2>Logical Operators</h2>
            <ul>
                <li><code>&&</code> AND - short-circuit: if first is false, second not evaluated</li>
                <li><code>||</code> OR - short-circuit: if first is true, second not evaluated</li>
                <li><code>!</code> NOT - inverts boolean</li>
            </ul>
            
            <h2>Assignment Operators</h2>
            <p><code>=</code> <code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code> - compound assignment: x += 5 is x = x + 5</p>
            
            <h2>Increment/Decrement</h2>
            <p><code>++</code> <code>--</code> Prefix (++x): increment first, then use value. Postfix (x++): use value first, then increment.</p>
            
            <h2>Ternary Operator</h2>
            <p><code>condition ? valueIfTrue : valueIfFalse</code> - compact if-else for expressions.</p>
        `,
        examples: [
            {
                code: `int a = 10, b = 3;
System.out.println(a + b);   // 13
System.out.println(a % b);   // 1 (remainder)
boolean result = (a > b && b > 0);  // true
a++;  // a is now 11`,
                caption: 'Common operator usage'
            }
        ],
        exercises: [
            {
                question: 'Write code that checks if a number is both positive AND even. Use variables num = 8.',
                starter: 'int num = 8;',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int num = 8;
        boolean isPositiveAndEven = (num > 0 && num % 2 == 0);
        System.out.println(isPositiveAndEven);
    }
}`,
                solution: `int num = 8;
boolean isPositiveAndEven = (num > 0 && num % 2 == 0);
System.out.println(isPositiveAndEven);  // true`,
                explanation: 'num > 0 checks positivity. num % 2 == 0 checks if remainder when divided by 2 is zero (even). Use && to require both.'
            },
            {
                question: 'Use the ternary operator to set a String variable: if num > 0 set "positive", else "non-positive". Use num = -5.',
                starter: 'int num = -5;',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int num = -5;
        String result = num > 0 ? "positive" : "non-positive";
        System.out.println(result);
    }
}`,
                solution: `int num = -5;
String result = num > 0 ? "positive" : "non-positive";
System.out.println(result);`,
                explanation: 'Ternary: condition ? valueIfTrue : valueIfFalse. Evaluates to one of the two values based on condition.'
            },
            {
                question: 'Calculate the remainder when 17 is divided by 5 using %. Print the result.',
                starter: '// Your code here',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int remainder = 17 % 5;
        System.out.println("Remainder: " + remainder);
    }
}`,
                solution: `int remainder = 17 % 5;
System.out.println("Remainder: " + remainder);  // 2`,
                explanation: 'The % operator returns the remainder. 17 divided by 5 is 3 with remainder 2.'
            }
        ]
    },
    controlFlow: {
        id: 'controlFlow',
        title: 'Control Flow',
        subtitle: 'Making decisions and looping',
        content: `
            <h2>if-else Statements</h2>
            <p>Execute code conditionally. Syntax: <code>if (condition) { } else if (condition) { } else { }</code>. Condition must be boolean. Braces required for multiple statements.</p>
            
            <h2>switch Statement</h2>
            <p>Select one of many code blocks. Works with byte, short, int, char, String, and enums. Use <code>break</code> to exit (otherwise fall-through). Java 14+ supports <code>switch</code> expressions with <code>-></code> and <code>yield</code>.</p>
            
            <h2>for Loop</h2>
            <p><code>for (init; condition; update) { }</code> - init runs once, condition checked before each iteration, update after each iteration. Use when iteration count is known.</p>
            
            <h2>while Loop</h2>
            <p><code>while (condition) { }</code> - condition checked before each iteration. May run zero times.</p>
            
            <h2>do-while Loop</h2>
            <p><code>do { } while (condition);</code> - condition checked after each iteration. Always runs at least once.</p>
            
            <h2>for-each Loop</h2>
            <p><code>for (Type item : collection) { }</code> - iterates over arrays and Iterable collections. Read-only (cannot modify collection).</p>
            
            <h2>Control Flow Keywords</h2>
            <ul>
                <li><code>break</code> - exit loop or switch immediately</li>
                <li><code>continue</code> - skip to next iteration of loop</li>
                <li><code>return</code> - exit method, optionally with value</li>
            </ul>
        `,
        examples: [
            {
                code: `// if-else
int score = 85;
if (score >= 90) {
    System.out.println("A");
} else if (score >= 80) {
    System.out.println("B");
} else {
    System.out.println("C");
}

// for loop
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}`,
                caption: 'Control flow examples'
            }
        ],
        exercises: [
            {
                question: 'Write a for loop that prints the first 10 even numbers (2, 4, 6, ... 20).',
                starter: '// Your loop here',
                solution: `for (int i = 2; i <= 20; i += 2) {
    System.out.println(i);
}`,
                explanation: 'Start at 2, increment by 2 each time (i += 2), and stop when i exceeds 20. This produces 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.'
            },
            {
                question: 'Use a switch statement to convert a number 1-3 to a day name. 1=Monday, 2=Tuesday, 3=Wednesday. Use day = 2.',
                starter: 'int day = 2;',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int day = 2;
        String dayName;
        switch (day) {
            case 1: dayName = "Monday"; break;
            case 2: dayName = "Tuesday"; break;
            case 3: dayName = "Wednesday"; break;
            default: dayName = "Unknown";
        }
        System.out.println(dayName);
    }
}`,
                solution: `int day = 2;
String dayName;
switch (day) {
    case 1: dayName = "Monday"; break;
    case 2: dayName = "Tuesday"; break;
    case 3: dayName = "Wednesday"; break;
    default: dayName = "Unknown";
}
System.out.println(dayName);`,
                explanation: 'switch matches day value to case. break prevents fall-through. default handles unmatched values.'
            },
            {
                question: 'Use a while loop to print numbers from 1 to 5.',
                starter: '// Your while loop here',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int i = 1;
        while (i <= 5) {
            System.out.println(i);
            i++;
        }
    }
}`,
                solution: `int i = 1;
while (i <= 5) {
    System.out.println(i);
    i++;
}`,
                explanation: 'Initialize counter before loop. Condition checked before each iteration. Increment inside loop.'
            }
        ]
    },
    arrays: {
        id: 'arrays',
        title: 'Arrays',
        subtitle: 'Storing multiple values',
        content: `
            <h2>What are Arrays?</h2>
            <p>Arrays are fixed-size containers that hold multiple values of the same type. Elements are accessed by index (0-based). Arrays are objects in Java—they have a <code>length</code> field. Once created, size cannot change.</p>
            
            <h2>Declaration and Initialization</h2>
            <ul>
                <li><code>int[] arr = new int[5];</code> - 5 elements, default 0</li>
                <li><code>int[] arr = {1, 2, 3, 4, 5};</code> - inline initialization</li>
                <li><code>int[] arr = new int[]{1, 2, 3};</code> - anonymous array</li>
            </ul>
            
            <h2>Array Properties and Methods</h2>
            <ul>
                <li><code>array.length</code> - number of elements (field, not method)</li>
                <li><code>Arrays.toString(arr)</code> - returns "[1, 2, 3]" for printing</li>
                <li><code>Arrays.sort(arr)</code> - sorts in place (ascending)</li>
                <li><code>Arrays.copyOf(arr, newLength)</code> - copy array</li>
                <li><code>Arrays.fill(arr, value)</code> - fill with value</li>
                <li><code>Arrays.equals(arr1, arr2)</code> - compare arrays</li>
            </ul>
            
            <h2>Multidimensional Arrays</h2>
            <p><code>int[][] matrix = new int[3][4];</code> - 3 rows, 4 columns. Can have jagged arrays: <code>int[][] jagged = new int[3][];</code></p>
        `,
        examples: [
            {
                code: `int[] scores = {85, 92, 78, 95, 88};
System.out.println(scores.length);  // 5
System.out.println(scores[0]);     // 85

// Loop through array
for (int score : scores) {
    System.out.println(score);
}`,
                caption: 'Array creation and iteration'
            }
        ],
        exercises: [
            {
                question: 'Create an array of 5 integers, find and print the sum of all elements.',
                starter: 'int[] numbers = {10, 20, 30, 40, 50};',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};
        int sum = 0;
        for (int num : numbers) {
            sum += num;
        }
        System.out.println("Sum: " + sum);
    }
}`,
                solution: `int[] numbers = {10, 20, 30, 40, 50};
int sum = 0;
for (int num : numbers) {
    sum += num;
}
System.out.println("Sum: " + sum);  // 150`,
                explanation: 'Initialize sum to 0, then use a for-each loop to add each element. The sum accumulates in the sum variable.'
            }
        ]
    },
    methods: {
        id: 'methods',
        title: 'Methods',
        subtitle: 'Reusable blocks of code',
        content: `
            <h2>What are Methods?</h2>
            <p>Methods are named blocks of code that perform a specific task. They enable code reuse, organization, and modularity. Methods belong to classes (or interfaces).</p>
            
            <h2>Method Syntax</h2>
            <p><code>accessModifier returnType methodName(parameterList) { body }</code></p>
            <ul>
                <li><strong>Access modifiers:</strong> public, private, protected, or default (package-private)</li>
                <li><strong>Return type:</strong> Any type or void (no return value)</li>
                <li><strong>Parameters:</strong> type name, comma-separated. Java passes by value (copy).</li>
            </ul>
            
            <h2>Method Overloading</h2>
            <p>Same method name, different parameter list (number or types). Return type alone cannot overload. Compiler selects based on arguments.</p>
            
            <h2>Varargs</h2>
            <p><code>void method(String... args)</code> - variable arguments. Treated as array. Must be last parameter.</p>
            
            <h2>Recursion</h2>
            <p>Method calling itself. Must have base case to terminate. Example: factorial, Fibonacci.</p>
        `,
        examples: [
            {
                code: `public static int add(int a, int b) {
    return a + b;
}

public static void greet(String name) {
    System.out.println("Hello, " + name);
}

// Method overloading
public static int add(int a, int b, int c) {
    return a + b + c;
}`,
                caption: 'Method definition and overloading'
            }
        ],
        exercises: [
            {
                question: 'Write a method called isEven that takes an int and returns true if the number is even, false otherwise.',
                starter: '// Your method here',
                solution: `public static boolean isEven(int num) {
    return num % 2 == 0;
}

// Usage:
System.out.println(isEven(4));   // true
System.out.println(isEven(7));   // false`,
                explanation: 'A number is even if dividing by 2 leaves no remainder. num % 2 == 0 checks this. Return the boolean result directly.'
            },
            {
                question: 'Write a recursive method factorial(int n) that returns n! (e.g., 5! = 120).',
                starter: '// Your method here',
                runnableStarter: `public class Main {
    public static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }
}`,
                solution: `public static int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
                explanation: 'Base case: n<=1 returns 1. Recursive case: n * factorial(n-1). 5! = 5*4*3*2*1 = 120.'
            },
            {
                question: 'Write an overloaded method greet() - one with no params (prints "Hello!"), one with String name (prints "Hello, name!").',
                starter: '// Your methods here',
                runnableStarter: `public class Main {
    public static void greet() {
        System.out.println("Hello!");
    }
    public static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }
    public static void main(String[] args) {
        greet();
        greet("Alice");
    }
}`,
                solution: `public static void greet() {
    System.out.println("Hello!");
}
public static void greet(String name) {
    System.out.println("Hello, " + name + "!");
}`,
                explanation: 'Overloading: same name, different parameters. Compiler picks based on arguments.'
            }
        ]
    },
    oop: {
        id: 'oop',
        title: 'Object-Oriented Programming',
        subtitle: 'Classes, objects, and the four pillars',
        content: `
            <h2>The Four Pillars of OOP</h2>
            <ol>
                <li><strong>Encapsulation:</strong> Bundling data and methods; hiding internal state with private fields and public getters/setters.</li>
                <li><strong>Inheritance:</strong> Child classes inherit fields and methods from parent classes using <code>extends</code>.</li>
                <li><strong>Polymorphism:</strong> Same interface, different implementations; objects of different types can be treated uniformly.</li>
                <li><strong>Abstraction:</strong> Hiding complex implementation; showing only essential features.</li>
            </ol>
            
            <h2>Classes vs Objects</h2>
            <p>A <strong>class</strong> is a blueprint. An <strong>object</strong> is an instance created with <code>new</code>. Classes contain fields (data) and methods (behavior).</p>
            
            <h2>Constructor</h2>
            <p>Special method with same name as class. No return type. Initializes object. Default constructor (no-arg) provided if none defined. <code>this</code> refers to current object.</p>
            
            <h2>Access Modifiers</h2>
            <ul>
                <li><code>private</code> - only within class</li>
                <li><code>protected</code> - class, package, subclasses</li>
                <li><code>public</code> - anywhere</li>
                <li>default (none) - class and package only</li>
            </ul>
            
            <h2>Getters and Setters</h2>
            <p>Convention: <code>getFieldName()</code> and <code>setFieldName(value)</code> for encapsulation. Allows validation and controlled access.</p>
        `,
        examples: [
            {
                code: `public class Student {
    private String name;
    private int age;
    
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}

// Usage:
Student s = new Student("Alice", 20);
System.out.println(s.getName());`,
                caption: 'Class with encapsulation (private fields, public getters/setters)'
            }
        ],
        exercises: [
            {
                question: 'Create a Rectangle class with width and height fields, a constructor, and a getArea() method that returns width * height.',
                starter: '// Your class here',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(5, 10);
        System.out.println("Area: " + r.getArea());
    }
}
class Rectangle {
    private double width;
    private double height;
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    public double getArea() {
        return width * height;
    }
}`,
                solution: `public class Rectangle {
    private double width;
    private double height;
    
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
    
    public double getArea() {
        return width * height;
    }
}

// Usage:
Rectangle r = new Rectangle(5, 10);
System.out.println(r.getArea());  // 50.0`,
                explanation: 'Use private for encapsulation. The constructor initializes fields. getArea() multiplies width and height.'
            }
        ]
    },
    inheritance: {
        id: 'inheritance',
        title: 'Inheritance',
        subtitle: 'Extending classes and reusing code',
        content: `
            <h2>What is Inheritance?</h2>
            <p>Inheritance allows a class (subclass/child) to inherit fields and methods from another class (superclass/parent). Use <code>extends</code>.</p>
            
            <h2>super Keyword</h2>
            <p><code>super()</code> calls parent constructor (must be first line in constructor). <code>super.methodName()</code> calls overridden parent method.</p>
            
            <h2>Method Overriding</h2>
            <p>Subclasses override parent methods with same signature. Use <code>@Override</code> annotation. Cannot override static, final, or private methods.</p>
            
            <h2>Object Class</h2>
            <p>All classes extend java.lang.Object. Key methods: <code>equals(Object)</code>, <code>hashCode()</code>, <code>toString()</code>, <code>clone()</code>, <code>getClass()</code>. Override equals() and hashCode() together.</p>
        `,
        examples: [
            {
                code: `public class Animal {
    protected String name;
    public Animal(String name) { this.name = name; }
    public void speak() { System.out.println("Some sound"); }
}

public class Dog extends Animal {
    public Dog(String name) { super(name); }
    @Override
    public void speak() { System.out.println("Woof!"); }
}

Dog d = new Dog("Buddy");
d.speak();  // Woof!`,
                caption: 'Inheritance and method overriding'
            }
        ],
        exercises: [
            {
                question: 'Create a Vehicle class with speed field and move() method. Create a Car class that extends Vehicle and overrides move() to print "Car is moving at X km/h".',
                starter: '// Your classes here',
                solution: `public class Vehicle {
    protected int speed;
    public Vehicle(int speed) { this.speed = speed; }
    public void move() { System.out.println("Moving"); }
}

public class Car extends Vehicle {
    public Car(int speed) { super(speed); }
    @Override
    public void move() {
        System.out.println("Car is moving at " + speed + " km/h");
    }
}

Car c = new Car(60);
c.move();  // Car is moving at 60 km/h`,
                explanation: 'Vehicle is the parent. Car extends it and calls super(speed) in constructor. Override move() with @Override to provide Car-specific output.'
            }
        ]
    },
    interfaces: {
        id: 'interfaces',
        title: 'Interfaces and Abstract Classes',
        subtitle: 'Defining contracts and partial implementations',
        content: `
            <h2>Interfaces</h2>
            <p>Interfaces define a contract - what methods a class must implement. A class implements an interface with <code>implements</code>. Interfaces can have default and static methods (Java 8+).</p>
            
            <h2>Abstract Classes</h2>
            <p>Abstract classes can have both abstract methods (no body) and concrete methods. They cannot be instantiated directly. Use <code>abstract</code>.</p>
            
            <h2>Key Differences</h2>
            <ul>
                <li>Interface: multiple inheritance, no fields (except static final), all methods abstract by default</li>
                <li>Abstract class: single inheritance, can have fields and constructors, mix abstract and concrete methods</li>
            </ul>
        `,
        examples: [
            {
                code: `public interface Drawable {
    void draw();
}

public class Circle implements Drawable {
    @Override
    public void draw() {
        System.out.println("Drawing a circle");
    }
}

// Abstract class
public abstract class Shape {
    protected String color;
    public abstract double area();
}`,
                caption: 'Interface implementation and abstract class'
            }
        ],
        exercises: [
            {
                question: 'Create an interface Playable with a method play(). Create a Guitar class that implements Playable and prints "Playing guitar" in play().',
                starter: '// Your interface and class',
                runnableStarter: `interface Playable {
    void play();
}
class Guitar implements Playable {
    @Override
    public void play() {
        System.out.println("Playing guitar");
    }
}
public class Main {
    public static void main(String[] args) {
        Playable p = new Guitar();
        p.play();
    }
}`,
                solution: `public interface Playable {
    void play();
}

public class Guitar implements Playable {
    @Override
    public void play() {
        System.out.println("Playing guitar");
    }
}

Playable p = new Guitar();
p.play();  // Playing guitar`,
                explanation: 'Interface declares play(). Guitar implements it and provides the body. You can reference a Guitar as Playable (polymorphism).'
            },
            {
                question: 'Create an interface MyComparable with compareTo(other). Create a Student class that implements it, comparing by name.',
                starter: '// Your interface and class',
                runnableStarter: `interface MyComparable<T> {
    int compareTo(T other);
}
class Student implements Comparable<Student> {
    private String name;
    public Student(String name) { this.name = name; }
    @Override
    public int compareTo(Student other) {
        return this.name.compareTo(other.name);
    }
}
public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Bob");
        Student s2 = new Student("Alice");
        System.out.println(s1.compareTo(s2));
    }
}`,
                solution: `interface MyComparable<T> {
    int compareTo(T other);
}
class Student implements MyComparable<Student> {
    private String name;
    public Student(String name) { this.name = name; }
    @Override
    public int compareTo(Student other) {
        return this.name.compareTo(other.name);
    }
}`,
                explanation: 'Generic interface MyComparable<T>. compareTo returns negative, 0, or positive. String.compareTo() for lexicographic order.'
            }
        ]
    },
    exceptions: {
        id: 'exceptions',
        title: 'Exception Handling',
        subtitle: 'Dealing with errors gracefully',
        content: `
            <h2>What are Exceptions?</h2>
            <p>Exceptions are events that disrupt normal program flow. Java provides try-catch-finally to handle them.</p>
            
            <h2>Exception Hierarchy</h2>
            <p>Throwable → Error (don't catch) | Exception → RuntimeException (unchecked) | Checked Exceptions</p>
            
            <h2>try-catch-finally</h2>
            <ul>
                <li><strong>try:</strong> Code that might throw an exception</li>
                <li><strong>catch:</strong> Handle specific exception types</li>
                <li><strong>finally:</strong> Always executes (cleanup code)</li>
            </ul>
            
            <h2>throws vs throw</h2>
            <p><code>throws</code> declares that a method may throw an exception. <code>throw</code> actually throws an exception.</p>
        `,
        examples: [
            {
                code: `try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    System.out.println("Cleanup done");
}

// Throwing
if (age < 0) {
    throw new IllegalArgumentException("Age cannot be negative");
}`,
                caption: 'try-catch-finally and throwing exceptions'
            }
        ],
        exercises: [
            {
                question: 'Write code that parses a string to an int. Catch NumberFormatException and print "Invalid number format".',
                starter: 'String input = "abc";',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        String input = "abc";
        try {
            int num = Integer.parseInt(input);
            System.out.println(num);
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format");
        }
    }
}`,
                solution: `String input = "abc";
try {
    int num = Integer.parseInt(input);
    System.out.println(num);
} catch (NumberFormatException e) {
    System.out.println("Invalid number format");
}`,
                explanation: 'Integer.parseInt() throws NumberFormatException when the string cannot be converted to a number. Catch it and handle gracefully.'
            },
            {
                question: 'Use try-catch-finally. In try: divide 10 by 0. In catch: print the exception message. In finally: print "Done".',
                starter: '// Your try-catch-finally here',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Done");
        }
    }
}`,
                solution: `try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Error: " + e.getMessage());
} finally {
    System.out.println("Done");
}`,
                explanation: 'ArithmeticException for divide by zero. getMessage() returns the error message. finally always runs.'
            },
            {
                question: 'Throw an IllegalArgumentException if age is negative. Use age = -5.',
                starter: 'int age = -5;',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        int age = -5;
        if (age < 0) {
            throw new IllegalArgumentException("Age cannot be negative: " + age);
        }
        System.out.println("Age: " + age);
    }
}`,
                solution: `int age = -5;
if (age < 0) {
    throw new IllegalArgumentException("Age cannot be negative: " + age);
}`,
                explanation: 'throw new ExceptionType("message") creates and throws. IllegalArgumentException for invalid arguments.'
            }
        ]
    },
    strings: {
        id: 'strings',
        title: 'Strings',
        subtitle: 'Working with text in Java',
        content: `
            <h2>String Immutability</h2>
            <p>Strings in Java are immutable - once created, they cannot be changed. "Modifications" create new String objects. Use StringBuilder for mutable string building.</p>
            
            <h2>String Methods</h2>
            <ul>
                <li><code>length()</code> - number of characters</li>
                <li><code>charAt(int index)</code> - character at index (0-based)</li>
                <li><code>substring(int start, int end)</code> - substring (end exclusive)</li>
                <li><code>substring(int start)</code> - from start to end</li>
                <li><code>equals(Object obj)</code> - content comparison (use this, not ==)</li>
                <li><code>equalsIgnoreCase(String)</code> - case-insensitive comparison</li>
                <li><code>toLowerCase()</code> <code>toUpperCase()</code> - case conversion</li>
                <li><code>trim()</code> - remove leading/trailing whitespace</li>
                <li><code>indexOf(String/char)</code> - first occurrence (-1 if not found)</li>
                <li><code>lastIndexOf(String/char)</code> - last occurrence</li>
                <li><code>contains(CharSequence)</code> - true if substring exists</li>
                <li><code>replace(old, new)</code> - replace all occurrences</li>
                <li><code>split(String regex)</code> - split into String array</li>
                <li><code>startsWith(String)</code> <code>endsWith(String)</code> - prefix/suffix check</li>
            </ul>
            
            <h2>StringBuilder Methods</h2>
            <ul>
                <li><code>append(x)</code> - add to end</li>
                <li><code>insert(offset, x)</code> - insert at position</li>
                <li><code>reverse()</code> - reverse in place</li>
                <li><code>toString()</code> - convert to String</li>
            </ul>
        `,
        examples: [
            {
                code: `String s = "Hello, World!";
System.out.println(s.length());       // 13
System.out.println(s.substring(0, 5)); // Hello
System.out.println(s.contains("World")); // true

// StringBuilder
StringBuilder sb = new StringBuilder();
sb.append("Hello").append(" ").append("World");
System.out.println(sb.toString());`,
                caption: 'String methods and StringBuilder'
            }
        ],
        exercises: [
            {
                question: 'Write code that checks if a string is a palindrome (reads same forwards and backwards). Use "racecar".',
                starter: 'String word = "racecar";',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        String word = "racecar";
        String reversed = new StringBuilder(word).reverse().toString();
        boolean isPalindrome = word.equals(reversed);
        System.out.println(isPalindrome);
    }
}`,
                solution: `String word = "racecar";
String reversed = new StringBuilder(word).reverse().toString();
boolean isPalindrome = word.equals(reversed);
System.out.println(isPalindrome);  // true`,
                explanation: 'StringBuilder has a reverse() method. Convert back to String and compare with equals(). For "racecar", reversed is also "racecar".'
            },
            {
                question: 'Use split() to split "apple,banana,cherry" by comma and print each fruit on a new line.',
                starter: 'String fruits = "apple,banana,cherry";',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        String fruits = "apple,banana,cherry";
        String[] arr = fruits.split(",");
        for (String f : arr) {
            System.out.println(f);
        }
    }
}`,
                solution: `String fruits = "apple,banana,cherry";
String[] arr = fruits.split(",");
for (String f : arr) {
    System.out.println(f);
}`,
                explanation: 'split(",") returns String array. Loop with for-each to print each element.'
            },
            {
                question: 'Use indexOf() to find the position of "world" in "Hello world" and print it.',
                starter: 'String s = "Hello world";',
                runnableStarter: `public class Main {
    public static void main(String[] args) {
        String s = "Hello world";
        int pos = s.indexOf("world");
        System.out.println("Position: " + pos);
    }
}`,
                solution: `String s = "Hello world";
int pos = s.indexOf("world");
System.out.println("Position: " + pos);  // 6`,
                explanation: 'indexOf returns 0-based position. Returns -1 if not found.'
            }
        ]
    },
    collections: {
        id: 'collections',
        title: 'Collections Framework',
        subtitle: 'Lists, Sets, Maps and more',
        content: `
            <h2>Main Interfaces</h2>
            <ul>
                <li><strong>List:</strong> Ordered, allows duplicates. ArrayList (array-based, fast random access), LinkedList (node-based, fast insert/delete)</li>
                <li><strong>Set:</strong> No duplicates. HashSet (hash-based, unordered), TreeSet (sorted)</li>
                <li><strong>Map:</strong> Key-value pairs. HashMap (unordered), TreeMap (sorted by key)</li>
                <li><strong>Queue:</strong> FIFO. LinkedList, PriorityQueue (priority heap)</li>
            </ul>
            
            <h2>List Methods</h2>
            <ul>
                <li><code>add(E)</code> <code>add(index, E)</code> - add element</li>
                <li><code>remove(index)</code> <code>remove(Object)</code> - remove</li>
                <li><code>get(index)</code> <code>set(index, E)</code> - access/modify</li>
                <li><code>size()</code> <code>isEmpty()</code> <code>clear()</code></li>
                <li><code>indexOf(Object)</code> <code>contains(Object)</code></li>
            </ul>
            
            <h2>Map Methods</h2>
            <ul>
                <li><code>put(key, value)</code> - add/update</li>
                <li><code>get(key)</code> - retrieve (null if absent)</li>
                <li><code>remove(key)</code> <code>containsKey(key)</code> <code>containsValue(value)</code></li>
                <li><code>keySet()</code> <code>values()</code> <code>entrySet()</code></li>
            </ul>
            
            <h2>Arrays Utility</h2>
            <p><code>Arrays.asList(1, 2, 3)</code> - creates fixed-size List from array.</p>
        `,
        examples: [
            {
                code: `List<String> names = new ArrayList<>();
names.add("Alice");
names.add("Bob");
names.add("Alice");
System.out.println(names.size());  // 3

Set<String> unique = new HashSet<>(names);
System.out.println(unique.size());  // 2

Map<String, Integer> ages = new HashMap<>();
ages.put("Alice", 25);
ages.put("Bob", 30);
System.out.println(ages.get("Alice"));  // 25`,
                caption: 'ArrayList, HashSet, and HashMap usage'
            }
        ],
        exercises: [
            {
                question: 'Create an ArrayList of integers, add 5 numbers, then find and print the maximum value.',
                starter: 'List<Integer> numbers = new ArrayList<>();',
                runnableStarter: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>();
        numbers.add(34);
        numbers.add(12);
        numbers.add(56);
        numbers.add(8);
        numbers.add(42);
        int max = numbers.get(0);
        for (int num : numbers) {
            if (num > max) max = num;
        }
        System.out.println("Max: " + max);
    }
}`,
                solution: `List<Integer> numbers = new ArrayList<>();
numbers.add(34);
numbers.add(12);
numbers.add(56);
numbers.add(8);
numbers.add(42);

int max = numbers.get(0);
for (int num : numbers) {
    if (num > max) max = num;
}
System.out.println("Max: " + max);  // 56`,
                explanation: 'Initialize max with first element. Loop through and update max whenever you find a larger value.'
            },
            {
                question: 'Use a HashMap to count word occurrences. For "apple banana apple cherry apple", print each word and its count.',
                starter: 'String text = "apple banana apple cherry apple";',
                runnableStarter: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        String text = "apple banana apple cherry apple";
        Map<String, Integer> counts = new HashMap<>();
        for (String word : text.split(" ")) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        System.out.println(counts);
    }
}`,
                solution: `Map<String, Integer> counts = new HashMap<>();
for (String word : text.split(" ")) {
    counts.put(word, counts.getOrDefault(word, 0) + 1);
}
System.out.println(counts);`,
                explanation: 'getOrDefault(key, default) returns value or default if absent. Increment count for each word.'
            },
            {
                question: 'Use a HashSet to remove duplicates from a List of strings. Print the unique values.',
                starter: 'List<String> list = Arrays.asList("a", "b", "a", "c", "b");',
                runnableStarter: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> list = Arrays.asList("a", "b", "a", "c", "b");
        Set<String> unique = new HashSet<>(list);
        System.out.println(unique);
    }
}`,
                solution: `Set<String> unique = new HashSet<>(list);
System.out.println(unique);`,
                explanation: 'HashSet constructor accepts Collection. Automatically removes duplicates.'
            }
        ]
    },
    generics: {
        id: 'generics',
        title: 'Generics',
        subtitle: 'Type-safe reusable code',
        content: `
            <h2>What are Generics?</h2>
            <p>Generics enable types to be parameters when defining classes, interfaces, and methods. They provide compile-time type safety and eliminate casting. Type parameters: T (type), E (element), K (key), V (value).</p>
            
            <h2>Generic Classes</h2>
            <p><code>class Box&lt;T&gt; { private T item; }</code> - T is type parameter. Use: <code>Box&lt;String&gt; box = new Box&lt;&gt;();</code> (diamond operator &lt;&gt; infers type)</p>
            
            <h2>Generic Methods</h2>
            <p><code>public &lt;T&gt; T getFirst(List&lt;T&gt; list) { return list.get(0); }</code> - &lt;T&gt; declares type parameter before return type.</p>
            
            <h2>Bounded Type Parameters</h2>
            <ul>
                <li><code>&lt;T extends Number&gt;</code> - T must be Number or subclass (upper bound)</li>
                <li><code>&lt;T extends A & B&gt;</code> - multiple bounds (A and B)</li>
            </ul>
            
            <h2>Wildcards</h2>
            <ul>
                <li><code>? extends Type</code> - upper bound, read-only (producer)</li>
                <li><code>? super Type</code> - lower bound, write-only (consumer)</li>
                <li><code>?</code> - unbounded wildcard</li>
            </ul>
            
            <h2>Type Erasure</h2>
            <p>Generics are erased at compile time. Runtime sees raw types. Cannot create <code>new T()</code> or <code>new T[]</code>.</p>
        `,
        examples: [
            {
                code: `public class Box<T> {
    private T content;
    public void set(T content) { this.content = content; }
    public T get() { return content; }
}

Box<String> stringBox = new Box<>();
stringBox.set("Hello");
String s = stringBox.get();  // Type-safe, no casting`,
                caption: 'Generic class example'
            }
        ],
        exercises: [
            {
                question: 'Create a generic method swap that takes an array and two indices, then swaps the elements at those indices.',
                starter: '// Your method here',
                solution: `public static <T> void swap(T[] array, int i, int j) {
    T temp = array[i];
    array[i] = array[j];
    array[j] = temp;
}

// Usage:
String[] words = {"a", "b", "c"};
swap(words, 0, 2);
// words is now {"c", "b", "a"}`,
                explanation: 'Use <T> before return type for generic method. Store one element in temp, then swap. Works with any array type.'
            }
        ]
    },
    lambdas: {
        id: 'lambdas',
        title: 'Lambda Expressions & Streams',
        subtitle: 'Functional programming in Java',
        content: `
            <h2>Lambda Expressions</h2>
            <p>Lambdas provide a concise way to express instances of functional interfaces. Syntax: <code>(params) -> expression</code> or <code>(params) -> { statements }</code>. Type inference from context.</p>
            
            <h2>Functional Interfaces (java.util.function)</h2>
            <ul>
                <li><code>Runnable</code> - void run()</li>
                <li><code>Comparator&lt;T&gt;</code> - int compare(T, T)</li>
                <li><code>Predicate&lt;T&gt;</code> - boolean test(T)</li>
                <li><code>Function&lt;T,R&gt;</code> - R apply(T)</li>
                <li><code>Consumer&lt;T&gt;</code> - void accept(T)</li>
                <li><code>Supplier&lt;T&gt;</code> - T get()</li>
            </ul>
            
            <h2>Stream API Methods</h2>
            <ul>
                <li><code>filter(Predicate)</code> - keep matching elements</li>
                <li><code>map(Function)</code> - transform each element</li>
                <li><code>mapToInt</code> <code>mapToDouble</code> - primitive streams</li>
                <li><code>reduce</code> - combine to single value</li>
                <li><code>collect(Collector)</code> - gather to collection (Collectors.toList(), toSet(), toMap())</li>
                <li><code>forEach(Consumer)</code> - perform action on each</li>
                <li><code>sorted()</code> <code>sorted(Comparator)</code> - sort</li>
                <li><code>distinct()</code> <code>limit(n)</code> <code>skip(n)</code></li>
            </ul>
            
            <h2>Method References</h2>
            <p><code>String::valueOf</code> (static), <code>System.out::println</code> (instance), <code>String::length</code> (instance on first param)</p>
        `,
        examples: [
            {
                code: `// Lambda
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
names.forEach(name -> System.out.println(name));

// Stream
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
int sum = numbers.stream()
    .filter(n -> n % 2 == 0)
    .mapToInt(n -> n)
    .sum();
System.out.println(sum);  // 6`,
                caption: 'Lambda and Stream examples'
            }
        ],
        exercises: [
            {
                question: 'Use a Stream to filter a list of strings to only those longer than 3 characters, then collect to a new list.',
                starter: 'List<String> words = Arrays.asList("a", "ab", "abc", "abcd", "abcde");',
                runnableStarter: `import java.util.*;
import java.util.stream.Collectors;
public class Main {
    public static void main(String[] args) {
        List<String> words = Arrays.asList("a", "ab", "abc", "abcd", "abcde");
        List<String> longWords = words.stream()
            .filter(w -> w.length() > 3)
            .collect(Collectors.toList());
        System.out.println(longWords);
    }
}`,
                solution: `List<String> words = Arrays.asList("a", "ab", "abc", "abcd", "abcde");
List<String> longWords = words.stream()
    .filter(w -> w.length() > 3)
    .collect(Collectors.toList());
System.out.println(longWords);  // [abcd, abcde]

// Add: import java.util.stream.Collectors;`,
                explanation: 'stream() creates a stream. filter() keeps only elements where length > 3. collect(Collectors.toList()) gathers results into a List. Add import java.util.stream.Collectors; at the top.'
            }
        ]
    },
    io: {
        id: 'io',
        title: 'Input/Output',
        subtitle: 'Reading and writing data',
        content: `
            <h2>Scanner Methods (java.util.Scanner)</h2>
            <ul>
                <li><code>next()</code> - next token (whitespace-delimited)</li>
                <li><code>nextLine()</code> - entire line</li>
                <li><code>nextInt()</code> <code>nextDouble()</code> <code>nextBoolean()</code> - typed input</li>
                <li><code>hasNext()</code> <code>hasNextInt()</code> - check before reading</li>
                <li><code>close()</code> - close scanner</li>
            </ul>
            
            <h2>File I/O</h2>
            <ul>
                <li><strong>FileReader/FileWriter:</strong> Character-based, low-level</li>
                <li><strong>BufferedReader/BufferedWriter:</strong> Buffered for efficiency. readLine() for lines</li>
                <li><strong>Files class:</strong> readAllLines(Path), write(Path, content), exists(Path)</li>
            </ul>
            
            <h2>try-with-resources</h2>
            <p><code>try (Resource r = new Resource()) { }</code> - automatically closes resources implementing AutoCloseable. Prevents leaks. Multiple resources: <code>try (A a; B b) { }</code></p>
        `,
        examples: [
            {
                code: `// Scanner
Scanner scanner = new Scanner(System.in);
System.out.print("Enter name: ");
String name = scanner.nextLine();

// File reading with try-with-resources
try (BufferedReader br = new BufferedReader(
        new FileReader("file.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
}`,
                caption: 'Scanner and file reading'
            }
        ],
        exercises: [
            {
                question: 'Write code using Scanner to read two integers from the user and print their sum.',
                starter: 'Scanner scanner = new Scanner(System.in);',
                runnableStarter: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter first number: ");
        int a = scanner.nextInt();
        System.out.print("Enter second number: ");
        int b = scanner.nextInt();
        System.out.println("Sum: " + (a + b));
        scanner.close();
    }
}`,
                stdin: '5\n10\n',
                solution: `Scanner scanner = new Scanner(System.in);
System.out.print("Enter first number: ");
int a = scanner.nextInt();
System.out.print("Enter second number: ");
int b = scanner.nextInt();
System.out.println("Sum: " + (a + b));
scanner.close();`,
                explanation: 'nextInt() reads an integer. Call it twice for two numbers. Always close the Scanner when done.'
            }
        ]
    },
    multithreading: {
        id: 'multithreading',
        title: 'Multithreading',
        subtitle: 'Concurrent programming',
        content: `
            <h2>Creating Threads</h2>
            <ul>
                <li>Extend Thread, override run() - not recommended (single inheritance)</li>
                <li>Implement Runnable - preferred. Pass to Thread constructor</li>
                <li>ExecutorService - recommended. Manages thread pool</li>
            </ul>
            
            <h2>Thread Methods</h2>
            <ul>
                <li><code>start()</code> - begins execution (calls run()). Don't call run() directly</li>
                <li><code>join()</code> - wait for thread to finish</li>
                <li><code>sleep(long ms)</code> - pause thread</li>
                <li><code>interrupt()</code> - request thread stop</li>
            </ul>
            
            <h2>synchronized</h2>
            <p>Prevents multiple threads from executing synchronized block/method simultaneously. Use for thread safety. <code>synchronized(obj) { }</code> or <code>synchronized void method() { }</code></p>
            
            <h2>volatile and Atomic</h2>
            <p><code>volatile</code> - ensures visibility across threads. AtomicInteger, AtomicLong - lock-free thread-safe operations.</p>
        `,
        examples: [
            {
                code: `// Using Runnable
Thread t = new Thread(() -> {
    for (int i = 0; i < 5; i++) {
        System.out.println("Thread: " + i);
    }
});
t.start();
t.join();  // Wait for thread to finish`,
                caption: 'Creating and running a thread'
            }
        ],
        exercises: [
            {
                question: 'Create two threads that each print numbers 1-5. Use Runnable with lambda.',
                starter: '// Your threads here',
                runnableStarter: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                System.out.println("Thread 1: " + i);
            }
        });
        Thread t2 = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                System.out.println("Thread 2: " + i);
            }
        });
        t1.start();
        t2.start();
        t1.join();
        t2.join();
    }
}`,
                solution: `Thread t1 = new Thread(() -> {
    for (int i = 1; i <= 5; i++) {
        System.out.println("Thread 1: " + i);
    }
});
Thread t2 = new Thread(() -> {
    for (int i = 1; i <= 5; i++) {
        System.out.println("Thread 2: " + i);
    }
});
t1.start();
t2.start();
t1.join();
t2.join();`,
                explanation: 'Each lambda is a Runnable. start() begins execution. join() waits for completion. Output order may vary (concurrent).'
            },
            {
                question: 'Use Thread.sleep(1000) to pause the main thread for 1 second, then print "Done sleeping".',
                starter: '// Your code here',
                runnableStarter: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        System.out.println("Starting...");
        Thread.sleep(1000);
        System.out.println("Done sleeping");
    }
}`,
                solution: `System.out.println("Starting...");
Thread.sleep(1000);
System.out.println("Done sleeping");`,
                explanation: 'Thread.sleep(ms) pauses current thread. Throws InterruptedException - must declare or catch.'
            }
        ]
    }
};
