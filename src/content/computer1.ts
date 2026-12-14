import type { Unit } from '../lib/types'
import { C, L, M, N, T } from './h'

export const c1: Unit = {
  id: 'c1',
  n: 1,
  title: 'OOP & Java',
  tagline: 'The four big ideas of objects, and how Java runs.',
  color: '#1fcf8a',
  ink: '#053a24',
  sections: [
    {
      title: 'Object-oriented programming',
      modules: [
        {
          id: 'c1m1',
          title: 'POP vs OOP & the 4 principles',
          blurb: 'Abstraction, encapsulation, inheritance, polymorphism.',
          steps: [
            L(
              'Two ways to program',
              '**Procedure-oriented (POP):** the program is a list of functions; data floats around separately (C, BASIC).\n**Object-oriented (OOP):** the program is made of **objects** that bundle data **and** the methods that use it (Java).\n\nOOP mirrors real life: a phone has data (battery %, contacts) and behaviour (call, text).',
            ),
            L(
              'The four principles',
              '**Abstraction** — show only what matters, hide the details. (You use a phone without knowing its circuits.)\n**Encapsulation** — wrap data and methods into one unit and hide the data inside. (Like a capsule.)\n**Inheritance** — a new class reuses the features of an existing one. (A `Sneaker` class inherits from `Shoe`.)\n**Polymorphism** — one name, many forms. (`area()` works differently for a circle and a square.)',
              { irl: 'A Pinterest pin is an object: data (image, title, board) and behaviour (save, share) packed together.' },
            ),
            M(
              'c1m1a',
              'Bundling data and the methods that work on it into one unit is called…',
              'encapsulation',
              [
                ['abstraction', 'Abstraction is about showing only essentials. Wrapping data with methods is encapsulation.'],
                ['inheritance', 'Inheritance is reusing features of another class.'],
                ['polymorphism', 'Polymorphism is one name working in many forms.'],
              ],
              ['Encapsulation = enclose in a capsule.', 'Data + methods together in one class.', 'Encapsulation.'],
            ),
            M(
              'c1m1b',
              'A `KpopIdol` class reuses everything from a `Singer` class and adds dance moves. Which principle is this?',
              'Inheritance',
              [
                ['Polymorphism', 'Polymorphism is the same method behaving differently. Reusing a parent class’s features is inheritance.'],
                ['Encapsulation', 'Encapsulation is about bundling and hiding data.'],
                ['Abstraction', 'Abstraction hides details; this is about reusing a class.'],
              ],
              ['KpopIdol gets Singer’s features for free.', 'Child class reusing a parent class → inheritance.'],
            ),
            M(
              'c1m1c',
              'You drive a car without knowing how the engine works inside. Which principle does this show?',
              'Abstraction',
              [
                ['Encapsulation', 'Close, but encapsulation is about bundling data with methods. Showing only the essentials is abstraction.'],
                ['Inheritance', 'Nothing is being reused from a parent here.'],
                ['Polymorphism', 'There’s no single name taking many forms.'],
              ],
              ['You only see steering, pedals, gears.', 'The complicated details are hidden.', 'Showing only essentials = abstraction.'],
            ),
            M(
              'c1m1d',
              'One method name, `area()`, gives the right answer for both a circle and a rectangle. This is…',
              'polymorphism',
              [
                ['inheritance', 'Inheritance is about reusing a parent class.'],
                ['abstraction', 'Abstraction hides details; here one name takes many forms.'],
                ['encapsulation', 'Encapsulation bundles data and methods.'],
              ],
              ['Poly = many, morph = form.', 'area() has a different form for each shape.', 'Polymorphism.'],
            ),
          ],
        },
        {
          id: 'c1m2',
          title: 'How Java runs',
          blurb: 'Source code → bytecode → JVM.',
          steps: [
            L(
              'From your code to the screen',
              '1. You write **source code** in a `.java` file.\n2. The compiler `javac` turns it into **bytecode** (a `.class` file).\n3. The **Java Virtual Machine (JVM)** turns bytecode into machine code for that computer and runs it.\n\nBecause every OS has its own JVM, the same bytecode runs anywhere: ==write once, run anywhere==.',
            ),
            L(
              'Applications vs applets',
              '**Java application:** a standalone program with a `main()` method.\n**Applet:** a small Java program that ran inside a web page (old and no longer used).\n\nFeatures of Java: simple, object-oriented, robust, secure, platform independent, multithreaded.',
              { code: 'public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hi Ayu!");\n    }\n}' },
            ),
            M(
              'c1m2a',
              'The Java compiler converts source code into…',
              'bytecode',
              [
                ['machine code directly', 'Java first makes bytecode. The JVM then turns bytecode into machine code.'],
                ['a web page', 'Java programs aren’t compiled into HTML.'],
                ['another .java file', 'Compiling produces a .class file of bytecode.'],
              ],
              ['javac reads the .java file.', 'It outputs a .class file.', 'That file holds bytecode.'],
            ),
            M(
              'c1m2b',
              'What makes Java platform independent?',
              'Bytecode runs on any computer that has a JVM',
              [
                ['Java code runs without being compiled', 'Java is compiled — into bytecode. The JVM is what makes it portable.'],
                ['Java only runs on Windows', 'The opposite: it runs on Windows, macOS, Linux and more.'],
                ['Java is a small language', 'Size has nothing to do with portability.'],
              ],
              ['Bytecode isn’t tied to one processor.', 'Each OS has its own JVM.', 'So the same bytecode runs everywhere.'],
            ),
            T(
              'c1m2c',
              'A Java application needs a main() method to start running.',
              true,
              'The JVM starts a Java application by calling its main() method.',
              ['The JVM looks for public static void main(String[] args).', 'Execution begins there.', 'True.'],
            ),
            M(
              'c1m2d',
              'Which file extension holds Java bytecode?',
              '.class',
              [
                ['.java', '.java holds source code that you write.'],
                ['.exe', '.exe is a Windows program file, not Java bytecode.'],
                ['.byte', 'There’s no .byte extension in Java.'],
              ],
              ['Hello.java → javac → Hello.class', 'The .class file holds bytecode.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const c2: Unit = {
  id: 'c2',
  n: 2,
  title: 'Objects & Classes',
  tagline: 'Blueprints and the things made from them.',
  color: '#5ee1e6',
  ink: '#073a3e',
  sections: [
    {
      title: 'Objects and classes',
      modules: [
        {
          id: 'c2m1',
          title: 'Classes are blueprints',
          blurb: 'State, behaviour, and making objects with new.',
          steps: [
            L(
              'Class = blueprint, object = the real thing',
              'A **class** is a blueprint (an “object factory”). An **object** is one real thing built from it — an **instance**.\n\nEach object has **state** (attributes/variables) and **behaviour** (methods). A class is a **user-defined data type**.',
              {
                irl: 'A cupcake recipe is the class. Every cupcake you bake from it is an object with its own flavour and price.',
                code: 'class Cupcake {\n    String flavour;   // state\n    int price;        // state\n\n    void describe() { // behaviour\n        System.out.println(flavour + " costs " + price);\n    }\n}',
              },
            ),
            L(
              'Making objects',
              'Use `new` to create an object (it allocates memory), then the dot operator to use it. Calling a method is like sending the object a **message**.',
              { code: 'Cupcake c = new Cupcake();\nc.flavour = "Red velvet";\nc.price = 120;\nc.describe();   // Red velvet costs 120' },
            ),
            M(
              'c2m1a',
              'In the `Cupcake` class, `flavour` and `price` are…',
              'attributes (state)',
              [
                ['methods', 'Methods are behaviour, like describe(). flavour and price store data.'],
                ['objects', 'They are variables inside each object, not objects themselves.'],
                ['classes', 'Cupcake is the class; these are its attributes.'],
              ],
              ['Variables declared in a class hold an object’s data.', 'That data is the object’s state.', 'So they’re attributes.'],
            ),
            M(
              'c2m1b',
              'Which best describes a class?',
              'A blueprint for creating objects',
              [
                ['One specific object', 'A specific object is an instance. The class is the template for many.'],
                ['A single variable', 'A class can hold many variables and methods.'],
                ['A method that prints things', 'Methods live inside classes; a class is the whole blueprint.'],
              ],
              ['Class = template.', 'Objects are built from it with new.'],
            ),
            T(
              'c2m1c',
              'One class can be used to create many objects.',
              true,
              'That’s the point of a blueprint — like one recipe for many cupcakes.',
              ['new Cupcake() can be called again and again.', 'Each call makes a separate object.', 'True.'],
            ),
            C(
              'Cupcake c = new Cupcake();',
              M(
                'c2m1d',
                'What does `new Cupcake()` do here?',
                'Creates a new Cupcake object in memory',
                [
                  ['Creates a new class called Cupcake', 'The class already exists. new makes an object from it.'],
                  ['Deletes the old cupcake', 'new never deletes anything.'],
                  ['Prints the cupcake', 'Nothing is printed until a print statement runs.'],
                ],
                ['new allocates memory for an object.', 'Cupcake() builds it from the class.', 'c now refers to that object.'],
              ),
            ),
          ],
        },
      ],
    },
  ],
}

export const c3: Unit = {
  id: 'c3',
  n: 3,
  title: 'Values & Data Types',
  tagline: 'Characters, tokens, and the 8 primitive types.',
  color: '#ffad7a',
  ink: '#4a1f00',
  sections: [
    {
      title: 'Values and data types',
      modules: [
        {
          id: 'c3m1',
          title: 'Characters, tokens & escapes',
          blurb: 'ASCII, Unicode, tokens and \\n.',
          steps: [
            L(
              'Character sets',
              '**ASCII** uses 7 bits for 128 characters: \'A\' = ==65==, \'a\' = ==97==, \'0\' = 48.\n**Unicode** uses 16 bits and covers every script — English, Bengali, emoji. Java uses Unicode.',
            ),
            L(
              'Tokens',
              'The smallest meaningful pieces of a program:\n**Keywords** — reserved words (`int`, `class`, `if`)\n**Identifiers** — names you choose (`score`, `myName`)\n**Literals** — fixed values (`42`, `3.5`, `\'A\'`, `"Hi"`)\n**Operators** — `+  -  ==  &&`\n**Separators/punctuators** — `;  ,  {  }  (  )`\n\nIdentifier rules: start with a letter, _ or $; no spaces; not a keyword; case-sensitive.',
            ),
            L(
              'Escape sequences',
              'A backslash inside a string means “something special”:\n`\\n` new line, `\\t` tab, `\\\\` backslash, `\\"` double quote, `\\\'` single quote.',
              { code: 'System.out.println("Hi\\nAyu");\n// Output:\n// Hi\n// Ayu' },
            ),
            N(
              'c3m1a',
              'What is the ASCII code of the capital letter \'A\'?',
              65,
              'Capital letters start at 65.',
              [
                [97, '97 is lowercase \'a\'. Capitals come first, starting at 65.'],
                [48, '48 is the digit \'0\'.'],
              ],
              ['A = 65, B = 66, … Z = 90', 'a = 97, … z = 122'],
            ),
            M(
              'c3m1b',
              'Which is a valid Java identifier?',
              'myScore',
              [
                ['2ndPlace', 'Identifiers can’t start with a digit.'],
                ['class', '`class` is a keyword, so it can’t be a name.'],
                ['my score', 'Identifiers can’t contain spaces.'],
              ],
              ['Starts with a letter ✓', 'No spaces ✓', 'Not a keyword ✓ → myScore is valid'],
            ),
            C(
              'System.out.println("Hi\\nAyu");',
              M(
                'c3m1c',
                'What does this print?',
                'Hi and Ayu on two separate lines',
                [
                  ['Hi\\nAyu', '\\n isn’t printed as text — it’s the escape sequence for a new line.'],
                  ['HiAyu', '\\n adds a line break between them.'],
                  ['Hi Ayu', '\\n is a new line, not a space.'],
                ],
                ['\\n is the newline escape sequence.', 'It moves the cursor to the next line.', 'Output: Hi (new line) Ayu'],
              ),
            ),
            M(
              'c3m1d',
              'Which of these is a Java keyword?',
              'int',
              [
                ['String', 'String is a built-in class name, not a keyword.'],
                ['main', 'main is a method name, not a reserved keyword.'],
                ['Scanner', 'Scanner is a class from java.util.'],
              ],
              ['Keywords are reserved by Java.', 'int is a primitive-type keyword.', 'String, main and Scanner are names, not keywords.'],
            ),
          ],
        },
        {
          id: 'c3m2',
          title: 'Primitive types & conversion',
          blurb: 'Sizes, widening and casting.',
          steps: [
            L(
              'The 8 primitive types',
              '`byte` 1 byte · `short` 2 · `int` ==4== · `long` 8\n`float` 4 · `double` 8\n`char` 2 (Unicode) · `boolean` true/false\n\n**Non-primitive** (reference) types: `String`, arrays, classes.',
            ),
            L(
              'Type conversion',
              '**Implicit (widening):** Java converts a smaller type to a bigger one automatically. `5 + 2.0` → `7.0` (a double).\n**Explicit (casting):** you force it. `(int) 7.9` → `7` — the decimal part is **chopped off**, not rounded.\n\n`char` + `int` gives an `int`: `\'A\' + 1` → `66`.',
              { code: 'int i = 5;\ndouble d = i;        // widening: 5.0\nint j = (int) 7.9;   // casting: 7\nSystem.out.println(\'A\' + 1);   // 66' },
            ),
            N(
              'c3m2a',
              'How many bytes does an `int` take in Java?',
              4,
              'int is 32 bits.',
              [
                [2, '2 bytes is short (or char).'],
                [8, '8 bytes is long or double.'],
              ],
              ['int = 32 bits', '32 ÷ 8 = 4 bytes'],
              { unit: 'bytes' },
            ),
            N(
              'c3m2b',
              'What is the value of `(int) 7.9`?',
              7,
              'Casting to int chops off the decimal part.',
              [[8, 'Casting doesn’t round — it truncates. 7.9 becomes 7.']],
              ['(int) removes everything after the decimal point.', '7.9 → 7'],
            ),
            M(
              'c3m2c',
              'What is the type of the result of `5 + 2.0`?',
              'double',
              [
                ['int', 'One operand is a double, so Java widens the int to double.'],
                ['float', '2.0 is a double literal (a float literal needs an f, like 2.0f).'],
                ['long', 'There are no long values here.'],
              ],
              ['5 is int, 2.0 is double.', 'Java widens int to double.', '5.0 + 2.0 = 7.0 → double'],
            ),
            C(
              "System.out.println('A' + 1);",
              M(
                'c3m2d',
                'What does this print?',
                '66',
                [
                  ['B', 'char + int gives an int. To print B you’d need (char)(\'A\' + 1).'],
                  ['A1', 'That would need a String: "A" + 1. With a char it’s arithmetic.'],
                  ['An error', 'It compiles fine — the char is promoted to its code 65.'],
                ],
                ["'A' is promoted to its code, 65.", '65 + 1 = 66', 'The result is an int, so it prints 66.'],
              ),
            ),
          ],
        },
      ],
    },
  ],
}

export const c4: Unit = {
  id: 'c4',
  n: 4,
  title: 'Operators',
  tagline: 'Arithmetic, logic, ++ and precedence.',
  color: '#ff3ea5',
  ink: '#ffffff',
  sections: [
    {
      title: 'Operators in Java',
      modules: [
        {
          id: 'c4m1',
          title: 'Arithmetic, relational & logical',
          blurb: 'Integer division, %, comparisons and && ||.',
          steps: [
            L(
              'Arithmetic',
              '`+  -  *  /  %`\n\nWith two ints, `/` gives an **int** — the decimal part is dropped: `7 / 2` = ==3==.\n`%` gives the **remainder**: `17 % 5` = 2.',
              { irl: '17 cookies shared among 5 friends: 17 / 5 = 3 each, and 17 % 5 = 2 left over for you.' },
            ),
            L(
              'Relational & logical',
              'Relational operators give `true`/`false`: `<  >  <=  >=  ==  !=`\n⚠ `=` assigns a value; `==` **compares**.\n\nLogical: `&&` (AND — both true), `||` (OR — at least one true), `!` (NOT).',
            ),
            N(
              'c4m1a',
              'What is `17 % 5`?',
              2,
              '% gives the remainder after division.',
              [[3, '3 is 17 / 5 (the quotient). % gives what’s left over.']],
              ['17 ÷ 5 = 3 remainder 2', '17 % 5 = 2'],
            ),
            N(
              'c4m1b',
              'In Java, what is `7 / 2` (both are ints)?',
              3,
              'int / int drops the decimal part.',
              [[3.5, 'With two ints, Java does integer division: 3.5 becomes 3.']],
              ['7 and 2 are both int.', 'Integer division keeps only the whole part.', '7 / 2 = 3'],
            ),
            M(
              'c4m1c',
              'What does `(5 > 3) && (2 > 4)` evaluate to?',
              'false',
              [
                ['true', '&& needs both sides true. (2 > 4) is false.'],
                ['1', 'Java logical expressions give true/false, not 1/0.'],
                ['an error', 'It compiles fine and gives a boolean.'],
              ],
              ['5 > 3 → true', '2 > 4 → false', 'true && false → false'],
            ),
            M(
              'c4m1d',
              'Which operator checks whether two values are equal?',
              '==',
              [
                ['=', '`=` assigns a value. Comparing needs `==`.'],
                ['!=', '`!=` checks “not equal”.'],
                ['===', 'Java has no `===`; that’s JavaScript.'],
              ],
              ['= puts a value into a variable.', '== compares two values and gives true/false.'],
            ),
          ],
        },
        {
          id: 'c4m2',
          title: '++, shorthand & precedence',
          blurb: 'Prefix vs postfix, +=, ?: and the order of operations.',
          steps: [
            L(
              'Prefix vs postfix',
              '`++a` (**prefix**): change first, then use.\n`a++` (**postfix**): use first, then change.\n\nTry each one:',
              { widget: 'incdec' },
            ),
            L(
              'Shorthand, ternary & precedence',
              'Shorthand: `x += 5` means `x = x + 5` (also `-=  *=  /=  %=`).\nTernary: `condition ? valueIfTrue : valueIfFalse`.\n\nPrecedence (high → low): `()` → `++ -- !` → `* / %` → `+ -` → `< > <= >=` → `== !=` → `&&` → `||` → `?:` → `=`.\n\nAlso: `new` creates objects, the dot `.` reaches members, and `println` moves to a new line after printing (`print` doesn’t).',
            ),
            C(
              'int a = 5;\nint b = a++ + 2;',
              N(
                'c4m2a',
                'What is the value of `b`?',
                7,
                'Postfix uses the old value of a first.',
                [[8, 'a++ uses 5 first, then increases a to 6. So b = 5 + 2.']],
                ['a++ gives 5 (then a becomes 6)', 'b = 5 + 2', 'b = 7'],
              ),
            ),
            C(
              'int a = 5;\nint b = ++a * 2;',
              N(
                'c4m2b',
                'What is the value of `b`?',
                12,
                'Prefix changes a before using it.',
                [[10, '++a makes a = 6 first, then 6 × 2.']],
                ['++a → a becomes 6, value 6', 'b = 6 * 2', 'b = 12'],
              ),
            ),
            N(
              'c4m2c',
              'What is `2 + 3 * 4` in Java?',
              14,
              '* comes before +.',
              [[20, 'Multiplication first: 3 * 4 = 12, then 2 + 12.']],
              ['* has higher precedence than +', '3 * 4 = 12', '2 + 12 = 14'],
            ),
            C(
              'int x = 10;\nx += 5;\nx *= 2;',
              N(
                'c4m2d',
                'What is `x` at the end?',
                30,
                'x += 5 means x = x + 5.',
                [
                  [25, 'Do them in order: (10 + 5) × 2.'],
                  [20, 'Don’t skip the += 5 line: 15 × 2.'],
                ],
                ['x = 10 + 5 = 15', 'x = 15 * 2 = 30'],
              ),
            ),
            C(
              'String vibe = (10 > 7) ? "slay" : "nay";',
              M(
                'c4m2e',
                'What is stored in `vibe`?',
                '"slay"',
                [
                  ['"nay"', 'The condition 10 > 7 is true, so the first value is picked.'],
                  ['true', 'The ternary returns one of the two values, not the condition.'],
                  ['An error', 'This is a valid ternary expression.'],
                ],
                ['condition ? ifTrue : ifFalse', '10 > 7 is true', 'vibe = "slay"'],
              ),
            ),
          ],
        },
      ],
    },
  ],
}
