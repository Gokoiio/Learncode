(function () {
  "use strict";

  var STORAGE_KEY = "lc-javascript-course-v1";
  var PASS_SCORE = 7;
  var LESSONS = [
    {
      id: "l1",
      title: "Introduction to JavaScript",
      minutes: 10,
      objectives: [
        "Understand what JavaScript is and what it does on a website.",
        "Explain how HTML, CSS and JavaScript work together.",
        "Write a first JavaScript program and see its output."
      ],
      sections: [
        {
          heading: "What is JavaScript?",
          body: "<p>JavaScript is a programming language primarily used to make websites interactive. A programming language lets us give a computer precise instructions: store a value, make a decision, repeat a task, or respond to a person.</p><p>JavaScript is also used for games, applications, servers and automation. In this course, you will use it in a web browser, where it can respond to clicks and update a page.</p>"
        },
        {
          heading: "HTML, CSS and JavaScript work together",
          body: "<p>A typical website uses three main technologies:</p><ul><li><strong>HTML</strong> creates the structure and content.</li><li><strong>CSS</strong> controls appearance and design.</li><li><strong>JavaScript</strong> controls behaviour and interactions.</li></ul><p>For example, HTML creates a button, CSS styles it, and JavaScript determines what happens when someone clicks it. Think of HTML as the parts of a stage, CSS as the set and lighting, and JavaScript as the actions during the performance.</p>"
        },
        {
          heading: "Your first JavaScript program",
          body: "<p><code>console.log()</code> asks the browser to write a value to the developer console. It is a useful first tool because you can check what your program is doing without changing the page.</p><p>The text inside quotation marks is a <strong>string</strong>: a piece of text. JavaScript also understands numbers, so it can calculate <code>10 + 5</code>.</p>",
          code: 'console.log("Hello, world!");\n\nconsole.log("My name is Alex");\nconsole.log(10 + 5);\nconsole.log("I am learning JavaScript!");'
        },
        {
          heading: "Open the browser developer console",
          body: "<p>Open this page in a desktop browser, then open Developer Tools: usually <kbd>F12</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> on Windows/Linux, and <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd> on macOS. Choose the <strong>Console</strong> tab. You can type <code>console.log(\"Hello!\")</code> there and press Enter.</p><p>The browser runs the instruction and displays <code>Hello!</code>. Later, you will save JavaScript in a file and connect it to an HTML page.</p>"
        }
      ],
      resource: {
        title: "What is JavaScript? — MDN",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript"
      },
      videos: [
        {
          title: "freeCodeCamp JavaScript beginner tutorials",
          detail: "YouTube search results · choose a beginner tutorial that suits your pace",
          url: "https://www.youtube.com/results?search_query=freecodecamp+javascript+beginner+tutorial"
        }
      ],
      exercises: [
        {
          id: "l1e1",
          title: "Print a greeting",
          difficulty: "Easy",
          prompt: "Write a <code>console.log()</code> statement that displays the string <code>Hello, world!</code>. Keep the text inside quotation marks.",
          starter: "// Write your first output statement here",
          hints: ["Use the function name <code>console.log</code>.", "Put the text in quotation marks inside parentheses.", "Finish the statement with a semicolon: <code>console.log(\"Hello, world!\");</code>."],
          solution: 'console.log("Hello, world!");',
          checks: [
            { label: "Calls console.log()", pattern: /console\s*\.\s*log\s*\(/i, hint: "Write <code>console.log(...)</code> to send a value to the console." },
            { label: "Includes the requested greeting", pattern: /hello,\s*world!/i, hint: "Put <code>Hello, world!</code> inside a quoted string." }
          ]
        },
        {
          id: "l1e2",
          title: "Introduce yourself",
          difficulty: "Easy",
          prompt: "Display your name and your age in the console. Use at least two <code>console.log()</code> calls, and include an age as a number.",
          starter: 'console.log("My name is ");\nconsole.log("I am years old.");',
          hints: ["Use one output statement for your name and another for your age.", "A number does not need quotation marks: <code>console.log(16);</code> is numeric output.", "Your statements should mention your name and include a number."],
          solution: 'console.log("My name is Alex");\nconsole.log(16);',
          checks: [
            { label: "Uses at least two console.log() calls", test: function (code) { return countMatches(code, /console\s*\.\s*log\s*\(/gi) >= 2; }, hint: "Use a separate <code>console.log()</code> for your name and age." },
            { label: "Includes a number", pattern: /console\s*\.\s*log\s*\(\s*\d+/, hint: "Display your age as a number, for example <code>console.log(16)</code>." },
            { label: "Includes a name string", pattern: /console\s*\.\s*log\s*\(\s*["'`][^"'`]+["'`]\s*\)/, hint: "Display your name as text inside quotes in a <code>console.log()</code> call." }
          ]
        },
        {
          id: "l1e3",
          title: "Make the first calculation",
          difficulty: "Easy",
          prompt: "Display the result of <code>25 + 75</code>, then display the exact message <code>I am a programmer!</code>.",
          starter: "// Add a calculation and a message",
          hints: ["Put the arithmetic expression <code>25 + 75</code> inside <code>console.log()</code>.", "The message is a string, so wrap it in quotes.", "You need two output calls: one for the calculation and one for the message."],
          solution: 'console.log(25 + 75);\nconsole.log("I am a programmer!");',
          checks: [
            { label: "Displays 25 + 75 as an expression", pattern: /console\s*\.\s*log\s*\(\s*25\s*\+\s*75\s*\)/, hint: "Write <code>console.log(25 + 75);</code> so JavaScript performs the addition." },
            { label: "Displays the requested message", pattern: /console\s*\.\s*log\s*\(\s*["'`]i am a programmer!["'`]\s*\)/i, hint: "Use <code>console.log(\"I am a programmer!\");</code>." }
          ]
        }
      ]
    },
    {
      id: "l2",
      title: "Variables and data types",
      minutes: 20,
      objectives: [
        "Store and update information with variables.",
        "Choose between <code>let</code> and <code>const</code>.",
        "Recognize strings, numbers, booleans and <code>undefined</code>.",
        "Use <code>typeof</code> and template literals."
      ],
      sections: [
        {
          heading: "A variable is a labelled box",
          body: "<p>A <strong>variable</strong> is a named place to store information so your program can use it later. Imagine a labelled box: the label is the variable name and the contents are its value. In <code>let username = \"Alex\";</code>, <code>let</code> asks JavaScript to create a variable, <code>username</code> is its name, and <code>\"Alex\"</code> is its value.</p><p>Choose descriptive names such as <code>totalPoints</code> or <code>favouriteGame</code>. JavaScript variable names are case-sensitive: <code>score</code> and <code>Score</code> are different names.</p>",
          code: 'let username = "Alex";\nlet age = 16;\nlet score = 100;\n\nconsole.log(username);\nconsole.log(age);'
        },
        {
          heading: "Use let when a value can change",
          body: "<p>A variable declared with <code>let</code> can be assigned a new value later. The first line creates <code>score</code>; the next line updates it. You do not write <code>let</code> a second time when updating the same variable.</p>",
          code: "let score = 10;\nscore = 20;\nconsole.log(score); // 20"
        },
        {
          heading: "Use const for a binding you will not reassign",
          body: "<p>Use <code>const</code> when you do not plan to assign a different value to the variable. It prevents reassignment, which helps catch mistakes. A <code>const</code> variable must have a value when it is created.</p>",
          code: 'const country = "France";\nconsole.log(country);'
        },
        {
          heading: "Four beginner-friendly data types",
          body: "<p>A <strong>data type</strong> describes what kind of value is stored:</p><ul><li><strong>String:</strong> text in quotes, such as <code>\"Alex\"</code>.</li><li><strong>Number:</strong> a whole or decimal number, such as <code>16</code> or <code>3.5</code>.</li><li><strong>Boolean:</strong> either <code>true</code> or <code>false</code>, useful for yes/no facts.</li><li><strong>Undefined:</strong> a variable with no value assigned yet.</li></ul><p>Use <code>typeof</code> to ask JavaScript for a value's type. For example, <code>typeof age</code> returns the string <code>\"number\"</code>.</p>",
          code: 'let name = "Alex";\nlet age = 16;\nlet isStudent = true;\nlet favouriteGame;\n\nconsole.log(typeof name);        // "string"\nconsole.log(typeof age);         // "number"\nconsole.log(typeof isStudent);   // "boolean"\nconsole.log(favouriteGame);      // undefined'
        },
        {
          heading: "Put variables inside template literals",
          body: "<p>A <strong>template literal</strong> uses backticks (<code>`</code>) instead of quotation marks. Inside it, <code>${...}</code> inserts the value of an expression into the text. This is a readable way to build messages that include variables.</p>",
          code: 'let username = "Alex";\nlet age = 16;\n\nconsole.log(`Hello ${username}, you are ${age} years old.`);'
        }
      ],
      resource: {
        title: "JavaScript variables — MDN",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables"
      },
      videos: [
        {
          title: "JavaScript King beginner tutorial search",
          detail: "YouTube search results · lesson and video lengths vary",
          url: "https://www.youtube.com/results?search_query=JavaScript+King+JavaScript+Tutorial+for+Beginners"
        }
      ],
      exercises: [
        {
          id: "l2e1",
          title: "Save personal information",
          difficulty: "Easy",
          prompt: "Create variables for a name, age, favourite game and whether you like programming. Use a string, a number and a boolean. Choose <code>const</code> for values that will not be reassigned.",
          starter: '// Declare name, age, favouriteGame and likesProgramming',
          hints: ["Use meaningful names such as <code>name</code>, <code>age</code>, <code>favouriteGame</code> and <code>likesProgramming</code>.", "Use quotes for text, a number without quotes for age, and <code>true</code> or <code>false</code> for the yes/no answer.", "Declare the four values with <code>let</code> or <code>const</code>."],
          solution: 'const name = "Alex";\nconst age = 16;\nconst favouriteGame = "Minecraft";\nconst likesProgramming = true;',
          checks: [
            { label: "Declares a name and a game", pattern: /\b(?:let|const)\s+name\b[\s\S]*\b(?:let|const)\s+favouriteGame\b/i, hint: "Declare both <code>name</code> and <code>favouriteGame</code> as variables." },
            { label: "Stores an age as a number", pattern: /\b(?:let|const)\s+age\s*=\s*\d+/i, hint: "Assign a number (without quotes) to an <code>age</code> variable." },
            { label: "Stores a boolean", pattern: /\b(?:let|const)\s+likesProgramming\s*=\s*(?:true|false)\b/i, hint: "Set <code>likesProgramming</code> to the boolean <code>true</code> or <code>false</code>." }
          ]
        },
        {
          id: "l2e2",
          title: "Update points",
          difficulty: "Easy",
          prompt: "Start with <code>points = 50</code>, add 25 to the existing value, and display the updated total.",
          starter: "let points = 50;\n// Add 25, then display points",
          hints: ["Declare <code>points</code> with the value <code>50</code>.", "Update it with <code>points = points + 25;</code> or <code>points += 25;</code>.", "Finish by displaying it with <code>console.log(points)</code>."],
          solution: "let points = 50;\npoints = points + 25;\nconsole.log(points);",
          checks: [
            { label: "Starts points at 50", pattern: /\b(?:let|const)\s+points\s*=\s*50\b/i, hint: "Start with <code>let points = 50;</code>." },
            { label: "Adds 25 to points", pattern: /\bpoints\s*(?:\+=\s*25|=\s*points\s*\+\s*25)\b/i, hint: "Update the value with <code>points += 25;</code> or <code>points = points + 25;</code>." },
            { label: "Displays the result", pattern: /console\s*\.\s*log\s*\(\s*points\s*\)/i, hint: "Display the updated variable: <code>console.log(points);</code>." }
          ]
        },
        {
          id: "l2e3",
          title: "Four kinds of arithmetic",
          difficulty: "Challenge",
          prompt: "Create two numerical variables and display their sum, difference, product and division. Refer to your variables in each calculation.",
          starter: "const first = 20;\nconst second = 5;\n// Display sum, difference, product and division",
          hints: ["Addition uses <code>+</code>, subtraction uses <code>-</code>, multiplication uses <code>*</code>, and division uses <code>/</code>.", "Put each expression in its own <code>console.log()</code> call.", "The two variables are already provided: combine <code>first</code> and <code>second</code> with each operator."],
          solution: "const first = 20;\nconst second = 5;\nconsole.log(first + second);\nconsole.log(first - second);\nconsole.log(first * second);\nconsole.log(first / second);",
          checks: [
            { label: "Uses addition and subtraction", test: function (code) { return /first\s*\+\s*second/i.test(code) && /first\s*-\s*second/i.test(code); }, hint: "Include both <code>first + second</code> and <code>first - second</code>." },
            { label: "Uses multiplication and division", test: function (code) { return /first\s*\*\s*second/i.test(code) && /first\s*\/\s*second/i.test(code); }, hint: "Include both <code>first * second</code> and <code>first / second</code>." },
            { label: "Displays all four results", test: function (code) { return countMatches(code, /console\s*\.\s*log\s*\(/gi) >= 4; }, hint: "Display each calculation with a <code>console.log()</code> call." }
          ]
        }
      ]
    },
    {
      id: "l3",
      title: "Operators and conditions",
      minutes: 15,
      objectives: [
        "Use arithmetic and comparison operators.",
        "Understand that comparisons produce true or false.",
        "Choose a branch with <code>if</code>, <code>else if</code> and <code>else</code>."
      ],
      sections: [
        {
          heading: "Operators perform work with values",
          body: "<p><strong>Arithmetic operators</strong> calculate with numbers:</p><ul><li><code>+</code> addition</li><li><code>-</code> subtraction</li><li><code>*</code> multiplication</li><li><code>/</code> division</li><li><code>%</code> remainder after division</li><li><code>**</code> power</li></ul><p>For example, <code>10 % 3</code> is <code>1</code>, because 3 fits into 10 three times with 1 left over. That remainder is useful for checking whether a number is even or odd.</p>",
          code: "console.log(10 + 5);  // 15\nconsole.log(10 % 3);  // 1\nconsole.log(2 ** 3);   // 8"
        },
        {
          heading: "Compare values",
          body: "<p><strong>Comparison operators</strong> ask a question and produce a boolean: <code>true</code> or <code>false</code>. Use <code>&gt;</code> and <code>&lt;</code> for greater/less than, <code>&gt;=</code> and <code>&lt;=</code> to include equality, <code>===</code> for strict equality, and <code>!==</code> for not equal.</p><p>Prefer <code>===</code> over <code>==</code>. Strict equality checks both value and type, which avoids surprising conversions.</p>",
          code: "console.log(10 > 5);    // true\nconsole.log(10 < 5);    // false\nconsole.log(10 === 10);  // true\nconsole.log(10 !== 5);   // true"
        },
        {
          heading: "Make a decision with if and else",
          body: "<p>A condition lets a program choose what to do. JavaScript checks the expression in the parentheses after <code>if</code>. When it is true, the first block runs; otherwise, the <code>else</code> block runs. Curly braces group the instructions for each path.</p>",
          code: 'let grade = 15;\n\nif (grade >= 10) {\n    console.log("You passed!");\n} else {\n    console.log("You failed.");\n}'
        },
        {
          heading: "Choose between several outcomes with else if",
          body: "<p>Use <code>else if</code> when there are more than two outcomes. JavaScript checks conditions from top to bottom and runs the first matching block. Put the most demanding threshold first so it is not caught by a broader condition.</p>",
          code: 'let grade = 15;\n\nif (grade >= 16) {\n    console.log("Excellent!");\n} else if (grade >= 10) {\n    console.log("Passed!");\n} else {\n    console.log("Try again!");\n}'
        }
      ],
      resource: {
        title: "Control flow and error handling — MDN",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling"
      },
      exercises: [
        {
          id: "l3e1",
          title: "Check a warm day",
          difficulty: "Easy",
          prompt: "Create a temperature value and use an <code>if</code>/<code>else</code> statement to check whether it is above 25. Display a different message in each branch.",
          starter: "const temperature = 28;\n// Check whether the temperature is above 25",
          hints: ["The condition should compare <code>temperature</code> with <code>25</code>.", "Use <code>if (temperature &gt; 25)</code>.", "Include both an <code>if</code> block and an <code>else</code> block."],
          solution: 'const temperature = 28;\nif (temperature > 25) {\n  console.log("It is warm!");\n} else {\n  console.log("It is not above 25.");\n}',
          checks: [
            { label: "Compares temperature with 25", pattern: /temperature\s*>\s*25/i, hint: "Check the comparison <code>temperature &gt; 25</code>." },
            { label: "Uses if and else branches", test: function (code) { return /\bif\s*\(/i.test(code) && /\belse\b/i.test(code); }, hint: "Use an <code>if</code> block and an <code>else</code> block for the two outcomes." },
            { label: "Displays a result", pattern: /console\s*\.\s*log\s*\(/i, hint: "Display a message in each branch with <code>console.log()</code>." }
          ]
        },
        {
          id: "l3e2",
          title: "Evaluate a score",
          difficulty: "Practice",
          prompt: "Write a score evaluation with four outcomes: 90 or more is Excellent, 70 or more is Good, 50 or more is Average, and below 50 Needs improvement. Check the highest threshold first.",
          starter: "const score = 76;\n// Add if, else if, else if and else branches",
          hints: ["Start with <code>if (score &gt;= 90)</code>, then check 70 and 50.", "Use two <code>else if</code> branches between the first <code>if</code> and the final <code>else</code>.", "Use the four outcome words in your messages."],
          solution: 'const score = 76;\nif (score >= 90) {\n  console.log("Excellent");\n} else if (score >= 70) {\n  console.log("Good");\n} else if (score >= 50) {\n  console.log("Average");\n} else {\n  console.log("Needs improvement");\n}',
          checks: [
            { label: "Checks all three thresholds", test: function (code) { return /score\s*>=\s*90/i.test(code) && /score\s*>=\s*70/i.test(code) && /score\s*>=\s*50/i.test(code); }, hint: "Check the thresholds <code>score &gt;= 90</code>, <code>score &gt;= 70</code>, and <code>score &gt;= 50</code>." },
            { label: "Uses a chain of branches", test: function (code) { return countMatches(code, /\belse\s+if\s*\(/gi) >= 2 && /\belse\s*\{/i.test(code); }, hint: "Use two <code>else if</code> branches and one final <code>else</code>." },
            { label: "Includes all four result labels", test: function (code) { return /excellent/i.test(code) && /\bgood\b/i.test(code) && /average/i.test(code) && /needs improvement/i.test(code); }, hint: "Display Excellent, Good, Average and Needs improvement in the corresponding branches." }
          ]
        },
        {
          id: "l3e3",
          title: "Even or odd?",
          difficulty: "Challenge",
          prompt: "Use the remainder operator to determine whether a number is even or odd. A number is even when its remainder after division by 2 is zero.",
          starter: "const number = 7;\n// Use % and an if/else condition",
          hints: ["The remainder expression is <code>number % 2</code>.", "Compare the remainder with zero using <code>=== 0</code>.", "Use <code>if</code> for even and <code>else</code> for odd."],
          solution: 'const number = 7;\nif (number % 2 === 0) {\n  console.log("Even");\n} else {\n  console.log("Odd");\n}',
          checks: [
            { label: "Uses the remainder operator with 2", pattern: /number\s*%\s*2/i, hint: "Use <code>number % 2</code> to find the remainder after dividing by 2." },
            { label: "Checks whether the remainder is zero", pattern: /%\s*2\s*===?\s*0/i, hint: "Compare the remainder with zero: <code>number % 2 === 0</code>." },
            { label: "Provides even and odd outcomes", test: function (code) { return /\beven\b/i.test(code) && /\bodd\b/i.test(code) && /\bif\s*\(/i.test(code) && /\belse\b/i.test(code); }, hint: "Use an if/else and include both the even and odd outcomes." }
          ]
        }
      ]
    },
    {
      id: "l4",
      title: "Functions",
      minutes: 15,
      objectives: [
        "Declare and call a reusable function.",
        "Pass information into a function with parameters.",
        "Return a value from a function.",
        "Recognize a basic arrow function."
      ],
      sections: [
        {
          heading: "Functions are reusable blocks of code",
          body: "<p>A <strong>function</strong> is a named set of instructions you can run whenever you need it. Defining a function does not run it; calling it by name does. Functions help avoid repeating the same instructions and give meaningful names to tasks.</p>",
          code: 'function sayHello() {\n    console.log("Hello!");\n}\n\nsayHello(); // Call the function'
        },
        {
          heading: "Pass information with parameters",
          body: "<p>A <strong>parameter</strong> is a named input written in the function definition. When you call the function, the value you provide is an <strong>argument</strong>. Here, <code>name</code> is the parameter, while <code>\"Alex\"</code> and <code>\"Sarah\"</code> are arguments.</p>",
          code: 'function greet(name) {\n    console.log(`Hello ${name}!`);\n}\n\ngreet("Alex");\ngreet("Sarah");'
        },
        {
          heading: "Return a result",
          body: "<p><code>return</code> sends a value out of a function. The caller can store that value, display it, or use it in another calculation. A function stops running when it reaches <code>return</code>.</p>",
          code: "function add(a, b) {\n    return a + b;\n}\n\nlet result = add(10, 5);\nconsole.log(result); // 15"
        },
        {
          heading: "Arrow functions",
          body: "<p>An <strong>arrow function</strong> is a shorter function syntax often used for small operations and event handlers. The parameters come before <code>=&gt;</code>, and the function body goes in curly braces. This version behaves like the earlier <code>multiply</code> function.</p>",
          code: "const multiply = (a, b) => {\n    return a * b;\n};\n\nconsole.log(multiply(5, 4)); // 20"
        }
      ],
      resource: {
        title: "Functions — MDN JavaScript Guide",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"
      },
      exercises: [
        {
          id: "l4e1",
          title: "Create a welcome function",
          difficulty: "Easy",
          prompt: "Declare a function named <code>welcome</code> that displays a friendly welcome message, then call it.",
          starter: "// Declare welcome(), then call it",
          hints: ["Start with <code>function welcome() { ... }</code>.", "Put a <code>console.log()</code> call inside the function body.", "After the closing brace, run it with <code>welcome();</code>."],
          solution: 'function welcome() {\n  console.log("Welcome to JavaScript!");\n}\n\nwelcome();',
          checks: [
            { label: "Declares welcome()", pattern: /function\s+welcome\s*\(\s*\)/i, hint: "Declare it with <code>function welcome() { ... }</code>." },
            { label: "Displays a message and calls the function", test: function (code) { return /console\s*\.\s*log\s*\(/i.test(code) && /welcome\s*\(\s*\)\s*;/i.test(code); }, hint: "Add a message inside the function and call <code>welcome();</code> after it." }
          ]
        },
        {
          id: "l4e2",
          title: "Return a square",
          difficulty: "Practice",
          prompt: "Create <code>square(number)</code>, which returns the number multiplied by itself. Call it with a number and display the result.",
          starter: "// Define square(number) and return its result",
          hints: ["The function needs a parameter named <code>number</code>.", "Return <code>number * number</code> from the function.", "Call the function inside <code>console.log()</code>."],
          solution: "function square(number) {\n  return number * number;\n}\n\nconsole.log(square(4));",
          checks: [
            { label: "Defines square(number)", pattern: /function\s+square\s*\(\s*number\s*\)/i, hint: "Declare a function named <code>square</code> with the parameter <code>number</code>." },
            { label: "Returns number multiplied by itself", pattern: /return\s+number\s*\*\s*number/i, hint: "Return <code>number * number</code>." },
            { label: "Calls and displays the function", test: function (code) { return /console\s*\.\s*log\s*\(\s*square\s*\(/i.test(code); }, hint: "Call <code>square(...)</code> inside <code>console.log()</code>." }
          ]
        },
        {
          id: "l4e3",
          title: "Estimate an age",
          difficulty: "Challenge",
          prompt: "Create <code>calculateAge(birthYear)</code> to return an approximate age using the current year 2025. Call it with a birth year and display the answer.",
          starter: "// Write calculateAge(birthYear)",
          hints: ["The approximate age is <code>2025 - birthYear</code>.", "Use a parameter called <code>birthYear</code> and return the calculation.", "Call <code>calculateAge(2009)</code> inside <code>console.log()</code>."],
          solution: "function calculateAge(birthYear) {\n  return 2025 - birthYear;\n}\n\nconsole.log(calculateAge(2009));",
          checks: [
            { label: "Defines calculateAge with a birthYear parameter", pattern: /function\s+calculateAge\s*\(\s*birthYear\s*\)/i, hint: "Declare <code>function calculateAge(birthYear)</code>." },
            { label: "Returns the year difference", pattern: /return\s+2025\s*-\s*birthYear/i, hint: "Return <code>2025 - birthYear</code>." },
            { label: "Calls and displays calculateAge()", test: function (code) { return /console\s*\.\s*log\s*\(\s*calculateAge\s*\(/i.test(code); }, hint: "Call the function inside <code>console.log()</code>." }
          ]
        }
      ]
    },
    {
      id: "l5",
      title: "Arrays and loops",
      minutes: 15,
      objectives: [
        "Create an array and access its elements with indexes.",
        "Change an array item, add an item with <code>push()</code>, and read <code>length</code>.",
        "Use a <code>for</code> loop and combine it with an array."
      ],
      sections: [
        {
          heading: "Arrays keep related values together",
          body: "<p>An <strong>array</strong> stores an ordered list of values in one variable. Square brackets create an array, and commas separate its items. The items can be strings, numbers, or other values.</p>",
          code: 'let games = ["Minecraft", "Roblox", "Fortnite"];\nconsole.log(games);'
        },
        {
          heading: "Indexes start at zero",
          body: "<p>Each array item has an <strong>index</strong>, its position in the list. JavaScript starts counting at <strong>zero</strong>: the first item is index 0, the second is index 1, and so on. Use square brackets after the array name to read or update an item.</p>",
          code: 'console.log(games[0]); // Minecraft\nconsole.log(games[1]); // Roblox\nconsole.log(games[2]); // Fortnite\n\ngames[1] = "Terraria"; // Replace the second item'
        },
        {
          heading: "Add items and find the length",
          body: "<p>The <code>push()</code> method adds an item to the end of an array. The <code>length</code> property tells you how many items the array currently contains. Remember: the final item's index is <code>length - 1</code>.</p>",
          code: 'games.push("Minecraft Dungeons");\nconsole.log(games.length);'
        },
        {
          heading: "Repeat instructions with a for loop",
          body: "<p>A <code>for</code> loop repeats a block. Its parentheses hold three parts: <strong>start</strong> (<code>let i = 0</code> runs once), <strong>condition</strong> (<code>i &lt; 5</code> is checked before each repeat), and <strong>update</strong> (<code>i++</code> adds one after each repeat). When the condition becomes false, the loop stops.</p>",
          code: 'for (let i = 0; i < 5; i++) {\n    console.log("Hello!");\n}'
        },
        {
          heading: "Loop through an array",
          body: "<p>Combine a loop with an array when you want to do something with every item. The loop starts at index 0, continues while the index is smaller than the array's length, and increments the index after each pass. This visits every valid position without writing a separate line for each fruit.</p>",
          code: 'let fruits = ["Apple", "Banana", "Orange"];\n\nfor (let i = 0; i < fruits.length; i++) {\n    console.log(fruits[i]);\n}'
        }
      ],
      resource: {
        title: "Indexed collections — MDN JavaScript Guide",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections"
      },
      exercises: [
        {
          id: "l5e1",
          title: "Your favourite games",
          difficulty: "Easy",
          prompt: "Create an array with five favourite games. Display the first and last games by using indexes.",
          starter: "const games = [];\n// Add five games and display the first and last",
          hints: ["Put five quoted game titles between the array's square brackets.", "The first item is at index <code>0</code>; the last is at index <code>4</code>.", "Display <code>games[0]</code> and <code>games[4]</code>."],
          solution: 'const games = ["Minecraft", "Roblox", "Fortnite", "Terraria", "Stardew Valley"];\nconsole.log(games[0]);\nconsole.log(games[4]);',
          checks: [
            { label: "Creates an array with at least five items", test: function (code) { var match = code.match(/=\s*\[([^\]]*)\]/); return !!match && countMatches(match[1], /,/g) >= 4; }, hint: "Create one array with at least five comma-separated game names." },
            { label: "Displays the first and last positions", test: function (code) { return /games\s*\[\s*0\s*\]/i.test(code) && /games\s*\[\s*4\s*\]/i.test(code); }, hint: "Display <code>games[0]</code> and <code>games[4]</code>." }
          ]
        },
        {
          id: "l5e2",
          title: "Count from 1 to 20",
          difficulty: "Practice",
          prompt: "Use a <code>for</code> loop to display every number from 1 through 20, including both endpoints.",
          starter: "// Write a for loop that logs 1 to 20",
          hints: ["Start the counter at 1.", "The condition must allow the value 20: use <code>i &lt;= 20</code>.", "Increment the counter and display it with <code>console.log(i)</code>."],
          solution: "for (let i = 1; i <= 20; i++) {\n  console.log(i);\n}",
          checks: [
            { label: "Starts at 1 and includes 20", pattern: /for\s*\(\s*let\s+i\s*=\s*1\s*;\s*i\s*<=\s*20\s*;/i, hint: "Start with <code>let i = 1</code> and use the condition <code>i &lt;= 20</code>." },
            { label: "Increments and displays the counter", test: function (code) { return /i\s*\+\+/i.test(code) && /console\s*\.\s*log\s*\(\s*i\s*\)/i.test(code); }, hint: "Increment with <code>i++</code> and display each value." }
          ]
        },
        {
          id: "l5e3",
          title: "Add up an array",
          difficulty: "Challenge",
          prompt: "Create an array of five numbers, then use a loop to calculate their total. Start a total at zero and add each array item to it.",
          starter: "const numbers = [2, 4, 6, 8, 10];\nlet total = 0;\n// Loop through numbers and add each value to total",
          hints: ["Use <code>i &lt; numbers.length</code> as the loop condition.", "Inside the loop, update the total with <code>total += numbers[i]</code>.", "Display <code>total</code> after the loop finishes."],
          solution: "const numbers = [2, 4, 6, 8, 10];\nlet total = 0;\nfor (let i = 0; i < numbers.length; i++) {\n  total += numbers[i];\n}\nconsole.log(total);",
          checks: [
            { label: "Creates an array of five numbers", test: function (code) { var match = code.match(/numbers\s*=\s*\[([^\]]*)\]/i); return !!match && countMatches(match[1], /\d+/g) >= 5; }, hint: "Create a <code>numbers</code> array with five numeric values." },
            { label: "Loops through the array and adds each item", test: function (code) { return /for\s*\(/i.test(code) && /numbers\.length/i.test(code) && /total\s*(?:\+=\s*numbers\s*\[\s*i\s*\]|=\s*total\s*\+\s*numbers\s*\[\s*i\s*\])/i.test(code); }, hint: "Loop while <code>i &lt; numbers.length</code>, then add <code>numbers[i]</code> to <code>total</code>." },
            { label: "Displays the final total", pattern: /console\s*\.\s*log\s*\(\s*total\s*\)/i, hint: "After the loop, display the total with <code>console.log(total)</code>." }
          ]
        }
      ]
    },
    {
      id: "l6",
      title: "HTML, the DOM and events",
      minutes: 25,
      objectives: [
        "Describe the DOM as the browser's structured representation of a page.",
        "Select an element and change its text.",
        "Listen for events with <code>addEventListener()</code>.",
        "Use a callback to respond to a button click."
      ],
      sections: [
        {
          heading: "The DOM connects JavaScript to HTML",
          body: "<p>The <strong>Document Object Model</strong> (DOM) is the browser's structured representation of an HTML page. The browser builds it when it reads your HTML. JavaScript can find elements in that structure and change their text, attributes, styles or children.</p><p>Here, <code>id=\"title\"</code> gives an element a unique name. <code>document.getElementById(\"title\")</code> asks the browser for that element, and <code>textContent</code> reads or replaces its text.</p>",
          code: '<h1 id="title">Hello!</h1>\n\n<script>\ndocument.getElementById("title").textContent = "Welcome!";\n</script>'
        },
        {
          heading: "Events let a page respond",
          body: "<p>An <strong>event</strong> is something that happens in a page or browser. Examples include a click, typing, mouse movement, or form submission. An event listener waits for a particular event and then runs instructions.</p><p><code>addEventListener(\"click\", ...)</code> registers a listener for clicks. The function passed to it is called a <strong>callback</strong>: it is a function given to another function to run later, when the event occurs. You do not call the callback yourself here; clicking the button makes the browser call it.</p>",
          code: '<button id="myButton">Click me</button>\n\n<script>\nconst button = document.getElementById("myButton");\n\nbutton.addEventListener("click", function() {\n    alert("You clicked the button!");\n});\n</script>'
        },
        {
          heading: "Build a small interactive page",
          body: "<p>Put the title, button and paragraph in your HTML, then select the button and paragraph in JavaScript. When the click event happens, the callback updates the paragraph's <code>textContent</code>. The JavaScript should run after the HTML elements exist; putting a script at the end of the body is a beginner-friendly way to ensure this.</p><p>Once this works, try a second interaction: change a style such as <code>document.body.style.backgroundColor</code> inside the same callback.</p>",
          code: '<h1>My first JavaScript website</h1>\n<button id="myButton">Click me</button>\n<p id="message">Click the button to begin.</p>\n\n<script>\nconst button = document.getElementById("myButton");\nconst message = document.getElementById("message");\n\nbutton.addEventListener("click", function() {\n  message.textContent = "JavaScript is working!";\n  document.body.style.backgroundColor = "lightyellow";\n});\n</script>'
        }
      ],
      resources: [
        {
          title: "Introduction to the DOM — MDN",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction"
        },
        {
          title: "addEventListener() — MDN",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
        }
      ],
      videos: [
        {
          title: "DOM manipulation beginner tutorials",
          detail: "YouTube search results · video lengths vary",
          url: "https://www.youtube.com/results?search_query=javascript+DOM+manipulation+beginner+tutorial"
        }
      ],
      exercises: [
        {
          id: "l6e1",
          title: "Update a heading",
          difficulty: "Easy",
          prompt: "Select the heading with ID <code>title</code> and change its text to <code>Welcome!</code> using <code>textContent</code>.",
          starter: '<h1 id="title">Hello!</h1>\n// Write your JavaScript below',
          hints: ["Call <code>document.getElementById(\"title\")</code>.", "Assign the new text to the element's <code>textContent</code> property.", "The complete expression looks like <code>document.getElementById(\"title\").textContent = \"Welcome!\";</code>."],
          solution: 'document.getElementById("title").textContent = "Welcome!";',
          checks: [
            { label: "Selects the title by its ID", pattern: /document\s*\.\s*getElementById\s*\(\s*["'`]title["'`]\s*\)/i, hint: "Find the element with <code>document.getElementById(\"title\")</code>." },
            { label: "Updates textContent to Welcome!", pattern: /\.textContent\s*=\s*["'`]Welcome!["'`]/i, hint: "Set the selected element's <code>textContent</code> to <code>\"Welcome!\"</code>." }
          ]
        },
        {
          id: "l6e2",
          title: "Make a button respond",
          difficulty: "Practice",
          prompt: "Select a button with ID <code>myButton</code>. Add a click listener that changes the paragraph with ID <code>message</code> to <code>JavaScript is working!</code>.",
          starter: '<button id="myButton">Click</button>\n<p id="message">Waiting…</p>\n// Select the elements and add a click listener',
          hints: ["Select the button and message with <code>document.getElementById()</code>.", "Call <code>button.addEventListener(\"click\", function() { ... })</code>.", "Inside the callback, set <code>message.textContent</code> to the requested sentence."],
          solution: 'const button = document.getElementById("myButton");\nconst message = document.getElementById("message");\nbutton.addEventListener("click", function() {\n  message.textContent = "JavaScript is working!";\n});',
          checks: [
            { label: "Selects both page elements", test: function (code) { return /getElementById\s*\(\s*["'`]myButton["'`]\s*\)/i.test(code) && /getElementById\s*\(\s*["'`]message["'`]\s*\)/i.test(code); }, hint: "Select the button by <code>myButton</code> and paragraph by <code>message</code>." },
            { label: "Listens for a click", pattern: /addEventListener\s*\(\s*["'`]click["'`]/i, hint: "Register a click callback using <code>addEventListener(\"click\", ...)</code>." },
            { label: "Changes the paragraph text", pattern: /\.textContent\s*=\s*["'`]JavaScript is working!["'`]/i, hint: "Inside the callback, set <code>message.textContent</code> to the requested message." }
          ]
        }
      ]
    },
    {
      id: "l7",
      title: "Final project: Interactive counter",
      minutes: 20,
      objectives: [
        "Combine variables, functions, conditions and events.",
        "Connect JavaScript to HTML elements.",
        "Keep application state in a variable and update the DOM.",
        "Build and test an interactive counter."
      ],
      sections: [
        {
          heading: "Project brief: a counter that responds",
          body: "<p>You have learned enough to build your first small interactive web application. The counter keeps its current number in a variable called <code>count</code>. Three buttons change that value, and one function updates what the page displays. A condition shows a message when the count reaches 10.</p><p>Create a folder with <code>index.html</code> and <code>script.js</code>. Save the HTML below in the first file and the JavaScript in the second. Open <code>index.html</code> in your browser and try every button.</p>"
        },
        {
          heading: "Step 1: the HTML page",
          body: "<p>The IDs are handles that JavaScript uses to find each element. The <code>&lt;script src=\"script.js\"&gt;</code> line loads your JavaScript file. It is near the end of the body so the counter and buttons already exist when the script asks for them.</p>",
          code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <title>My Counter</title>\n</head>\n<body>\n\n    <h1>My JavaScript Counter</h1>\n\n    <h2 id="counter">0</h2>\n\n    <button id="minus">-</button>\n    <button id="plus">+</button>\n    <button id="reset">Reset</button>\n\n    <p id="message"></p>\n\n    <script src="script.js"></script>\n</body>\n</html>'
        },
        {
          heading: "Step 2: the JavaScript",
          body: "<p><strong>1.</strong> <code>let count = 0</code> stores the changing application state. We use <code>let</code> because the number changes.</p><p><strong>2.</strong> The two <code>getElementById()</code> calls save references to the number and message elements.</p><p><strong>3.</strong> <code>updateCounter()</code> copies the current number into the page. It also checks whether the count is at least 10 and either displays a message or clears it. Keeping this update in one function avoids repeating the same work in every button callback.</p><p><strong>4.</strong> Each <code>addEventListener()</code> callback runs after its button is clicked. The plus callback increments with <code>count++</code>, the minus callback decrements with <code>count--</code>, and reset assigns zero. Each one calls <code>updateCounter()</code> so the visible page stays in sync.</p>",
          code: 'let count = 0;\n\nconst counter = document.getElementById("counter");\nconst message = document.getElementById("message");\n\nfunction updateCounter() {\n    counter.textContent = count;\n\n    if (count >= 10) {\n        message.textContent = "You reached 10!";\n    } else {\n        message.textContent = "";\n    }\n}\n\ndocument.getElementById("plus").addEventListener("click", function() {\n    count++;\n    updateCounter();\n});\n\ndocument.getElementById("minus").addEventListener("click", function() {\n    count--;\n    updateCounter();\n});\n\ndocument.getElementById("reset").addEventListener("click", function() {\n    count = 0;\n    updateCounter();\n});'
        },
        {
          heading: "Step 3: explore and extend",
          body: "<p>Try the live preview, then make one change at a time and test again. A useful debugging habit is to check the browser console if something does not work: spelling, capitalization and matching element IDs matter.</p><ul><li>Prevent the counter from going below zero.</li><li>Add a button that increases the counter by 10.</li><li>Change the message when it reaches 20.</li><li>Add CSS styling to make the app your own.</li></ul><p>For the first challenge, put the decrement behind a condition: only subtract when <code>count &gt; 0</code>. For the plus-10 button, use <code>count += 10</code>, then update the page.</p>"
        }
      ],
      exercises: [
        {
          id: "l7project",
          title: "Build and check the counter",
          difficulty: "Project",
          prompt: "Use the full JavaScript from the lesson to build the counter in <code>script.js</code>. Paste your JavaScript below when ready. The checker verifies the required structure without running your code.",
          starter: "// Paste your counter JavaScript here.\n// Include count, updateCounter, all three button listeners,\n// and the message shown at 10.",
          hints: ["Start with <code>let count = 0;</code> and select the counter and message elements.", "Write <code>updateCounter()</code> to update the displayed count and check <code>count &gt;= 10</code>.", "Add click listeners for <code>plus</code>, <code>minus</code> and <code>reset</code>; update the display after changing count."],
          solution: 'let count = 0;\nconst counter = document.getElementById("counter");\nconst message = document.getElementById("message");\nfunction updateCounter() {\n  counter.textContent = count;\n  if (count >= 10) {\n    message.textContent = "You reached 10!";\n  } else {\n    message.textContent = "";\n  }\n}\ndocument.getElementById("plus").addEventListener("click", function() {\n  count++;\n  updateCounter();\n});\ndocument.getElementById("minus").addEventListener("click", function() {\n  count--;\n  updateCounter();\n});\ndocument.getElementById("reset").addEventListener("click", function() {\n  count = 0;\n  updateCounter();\n});',
          checks: [
            { label: "Stores and displays the counter state", test: function (code) { return /\blet\s+count\s*=\s*0\b/i.test(code) && /counter\.textContent\s*=\s*count/i.test(code); }, hint: "Create <code>let count = 0</code> and set <code>counter.textContent = count</code>." },
            { label: "Updates the message at 10", test: function (code) { return /count\s*>=\s*10/i.test(code) && /You reached 10!/i.test(code); }, hint: "In <code>updateCounter()</code>, check <code>count &gt;= 10</code> and display <code>You reached 10!</code>." },
            { label: "Wires up plus, minus and reset", test: function (code) { return ["plus", "minus", "reset"].every(function (id) { return new RegExp('getElementById\\s*\\(\\s*["\\x27`]' + id + '["\\x27`]\\s*\\)\\s*\\.addEventListener\\s*\\(\\s*["\\x27`]click["\\x27`]', "i").test(code); }); }, hint: "Add a <code>click</code> listener for each of the <code>plus</code>, <code>minus</code> and <code>reset</code> buttons." },
            { label: "Refreshes the display after each action", test: function (code) { return countMatches(code, /updateCounter\s*\(\s*\)/gi) >= 3; }, hint: "Call <code>updateCounter()</code> after each button changes the count." }
          ]
        }
      ]
    }
  ];

  var QUIZ = [
    {
      question: "What is JavaScript mainly used for on a website?",
      answers: ["To define the page structure", "To control behaviour and interactions", "To store image files", "To choose the browser window size"],
      correct: 1,
      explanation: "JavaScript controls behaviour and interactions. HTML defines structure and CSS controls presentation."
    },
    {
      question: "Which declaration is the best choice for a value you plan to reassign?",
      answers: ["let", "const", "fixed", "value"],
      correct: 0,
      explanation: "A variable declared with let can be reassigned. const is for a binding you do not plan to reassign."
    },
    {
      question: 'What is the data type of the value true?',
      answers: ["String", "Number", "Boolean", "Undefined"],
      correct: 2,
      explanation: "true and false are boolean values. They are not strings unless surrounded by quotation marks."
    },
    {
      question: "What does 10 % 3 evaluate to?",
      answers: ["3", "1", "30", "0"],
      correct: 1,
      explanation: "The remainder operator % returns the remainder after division. Three goes into ten three times, with 1 left."
    },
    {
      question: "When does the code inside an if block run?",
      answers: ["Every time the page loads", "Only when its condition is true", "Only when its condition is false", "Only after a function returns"],
      correct: 1,
      explanation: "An if block runs when its condition evaluates to true. An else block handles the other path."
    },
    {
      question: "What does a function parameter do?",
      answers: ["Names an input a function can use", "Repeats a function forever", "Styles an HTML element", "Stores a browser event"],
      correct: 0,
      explanation: "A parameter is a named input in the function definition. The caller supplies an argument when calling it."
    },
    {
      question: "What is the index of the first item in a JavaScript array?",
      answers: ["1", "-1", "0", "It has no index"],
      correct: 2,
      explanation: "JavaScript arrays use zero-based indexes, so the first item is at index 0."
    },
    {
      question: "What does i++ commonly do in a for loop?",
      answers: ["Subtracts one from i", "Adds one to i", "Stops the loop", "Creates an array"],
      correct: 1,
      explanation: "i++ increases i by one, allowing a counting loop to move to its next value."
    },
    {
      question: "What is the DOM?",
      answers: ["A JavaScript data type", "A browser's structured representation of the page", "A CSS colour format", "A type of loop"],
      correct: 1,
      explanation: "The Document Object Model represents the page as elements that JavaScript can select and update."
    },
    {
      question: 'Which code listens for a button click?',
      answers: ['button.on("click", callback)', 'button.addEventListener("click", callback)', 'button.listen("button")', 'document.click(button)'],
      correct: 1,
      explanation: "addEventListener(\"click\", callback) registers a callback that the browser runs when the button is clicked."
    }
  ];

  function countMatches(value, pattern) {
    var matches = String(value).match(pattern);
    return matches ? matches.length : 0;
  }

  function escapeHtml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function defaultState() {
    return {
      answers: {},
      completedExercises: {},
      completedLessons: {},
      activityTotal: LESSONS.length + LESSONS.reduce(function (total, lesson) { return total + lesson.exercises.length; }, 0) + QUIZ.length,
      lastVisited: "l1",
      quizAnswers: [],
      quizActive: false,
      quizScores: [],
      completedAt: null
    };
  }

  var storageNotice = document.getElementById("jsStorageNotice");
  var storageWritable = true;

  function showStorageNotice(message) {
    if (!storageNotice) return;
    storageNotice.textContent = message;
    storageNotice.hidden = false;
  }

  function loadState() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultState();
      var parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object" || !parsed.completedLessons || !parsed.completedExercises) {
        storageWritable = false;
        showStorageNotice("Saved course progress could not be read. The saved data was left untouched; changes in this visit may not persist.");
        return defaultState();
      }
      return Object.assign(defaultState(), parsed);
    } catch (error) {
      storageWritable = false;
      showStorageNotice("Course progress storage is unavailable in this browser. You can continue learning, but changes may not persist.");
      return defaultState();
    }
  }

  var state = loadState();
  var currentLessonId = state.lastVisited || "l1";
  var currentQuizAttempt = state.quizActive ? state.quizAnswers : (state.quizScores.length ? null : []);
  var hintIndexes = {};

  function saveState() {
    if (!storageWritable) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      storageWritable = false;
      showStorageNotice("Progress could not be saved in this browser. Check available storage space or privacy settings.");
    }
  }

  function lessonById(id) {
    return LESSONS.find(function (lesson) { return lesson.id === id; }) || LESSONS[0];
  }

  function allExercisesComplete(lesson) {
    return lesson.exercises.every(function (exercise) { return !!state.completedExercises[exercise.id]; });
  }

  function quizBestScore() {
    return state.quizScores.reduce(function (best, score) { return Math.max(best, score); }, 0);
  }

  function quizHasPassed() {
    return quizBestScore() >= PASS_SCORE;
  }

  function courseComplete() {
    return LESSONS.every(function (lesson) { return !!state.completedLessons[lesson.id]; }) && quizHasPassed();
  }

  function totalCompletedActivities() {
    var lessonDone = LESSONS.filter(function (lesson) { return !!state.completedLessons[lesson.id]; }).length;
    var exerciseDone = LESSONS.reduce(function (total, lesson) {
      return total + lesson.exercises.filter(function (exercise) { return !!state.completedExercises[exercise.id]; }).length;
    }, 0);
    var quizDone = quizHasPassed() ? QUIZ.length : quizBestScore();
    var exerciseTotal = LESSONS.reduce(function (total, lesson) { return total + lesson.exercises.length; }, 0);
    return Math.round((lessonDone + exerciseDone + quizDone) / (LESSONS.length + exerciseTotal + QUIZ.length) * 100);
  }

  function renderProgress() {
    var doneCount = LESSONS.filter(function (lesson) { return !!state.completedLessons[lesson.id]; }).length;
    var percent = totalCompletedActivities();
    var bar = document.getElementById("jsOverallBar");
    var wrap = document.getElementById("jsOverallBarWrap");
    if (bar) bar.style.width = percent + "%";
    if (wrap) wrap.setAttribute("aria-valuenow", String(percent));
    document.getElementById("jsOverallLabel").textContent = doneCount + " of " + LESSONS.length + " lessons complete";
    document.getElementById("jsOverallPct").textContent = percent + "%";

    var nav = document.getElementById("jsLessonNav");
    nav.innerHTML = LESSONS.map(function (lesson, index) {
      var done = !!state.completedLessons[lesson.id];
      var active = lesson.id === currentLessonId;
      return '<button class="lesson-nav-btn' + (done ? " done" : "") + (active ? " active" : "") + '" type="button" data-lesson="' + lesson.id + '"' + (active ? ' aria-current="step"' : "") + '>'
        + '<span class="ln-num" aria-hidden="true">' + (done ? "✓" : String(index + 1).padStart(2, "0")) + '</span>'
        + '<span class="ln-txt"><b>' + escapeHtml(lesson.title) + '</b><small>' + lesson.minutes + ' min</small></span>'
        + '<span class="ln-status">' + (done ? '<span class="ok">Done</span>' : (allExercisesComplete(lesson) ? "Ready" : "In progress")) + '</span>'
        + '</button>';
    }).join("");

    nav.querySelectorAll("[data-lesson]").forEach(function (button) {
      button.addEventListener("click", function () { showLesson(button.getAttribute("data-lesson"), true); });
    });

    if (courseComplete()) {
      if (!state.completedAt) {
        state.completedAt = new Date().toISOString();
        saveState();
      }
    }
    renderCompletionScreen();
  }

  function objectiveList(objectives) {
    return "<ul>" + objectives.map(function (objective) { return "<li>" + objective + "</li>"; }).join("") + "</ul>";
  }

  function sectionMarkup(section) {
    var markup = '<h3>' + escapeHtml(section.heading) + '</h3>' + section.body;
    if (section.code) markup += '<pre class="ex-code"><code>' + escapeHtml(section.code) + '</code></pre>';
    return markup;
  }

  function videoMarkup(video) {
    return '<li><a href="' + escapeHtml(video.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(video.title) + '</a><small>' + escapeHtml(video.detail) + '</small></li>';
  }

  function exerciseMarkup(exercise) {
    var passed = !!state.completedExercises[exercise.id];
    var value = state.answers[exercise.id] === undefined ? exercise.starter : state.answers[exercise.id];
    return '<section class="ex-card js-exercise" id="exercise-' + exercise.id + '" aria-labelledby="title-' + exercise.id + '">'
      + '<div class="ex-head"><span class="ph-tag">PRACTICE</span><b id="title-' + exercise.id + '">' + escapeHtml(exercise.title) + '</b>'
      + '<span class="js-difficulty">' + escapeHtml(exercise.difficulty) + '</span>' + (passed ? '<span class="done-badge">✓ Completed</span>' : "") + '</div>'
      + '<div class="ex-prompt">' + exercise.prompt + '</div>'
      + '<label class="css-editor-label" for="answer-' + exercise.id + '">Your JavaScript answer</label>'
      + '<textarea class="css-editor js-answer" id="answer-' + exercise.id + '" data-answer="' + exercise.id + '" spellcheck="false" autocapitalize="off" autocomplete="off" aria-describedby="hint-' + exercise.id + ' feedback-' + exercise.id + '">' + escapeHtml(value) + '</textarea>'
      + '<div class="hint-box" id="hint-' + exercise.id + '" hidden></div>'
      + '<details class="js-solution"><summary>Show solution and explanation</summary><p>Compare the structure with your attempt. This solution is one valid approach; variable names and messages can differ.</p><pre class="ex-code"><code>' + escapeHtml(exercise.solution) + '</code></pre><p><strong>Why it works:</strong></p><ul>' + exercise.checks.map(function (check) { return "<li>" + check.hint + "</li>"; }).join("") + '</ul></details>'
      + '<div class="js-check-results" id="feedback-' + exercise.id + '" role="status" aria-live="polite"></div>'
      + '<div class="ex-foot"><button type="button" class="btn btn-primary btn-sm" data-check="' + exercise.id + '">Check answer</button>'
      + '<button type="button" class="btn btn-ghost btn-sm" data-hint="' + exercise.id + '">Hint</button>'
      + '<button type="button" class="btn btn-ghost btn-sm" data-reset="' + exercise.id + '">Reset</button>'
      + '<span class="status-txt">' + (passed ? "Completed — nice work!" : "Your answer is saved on this device.") + '</span></div></section>';
  }

  function resourcesMarkup(lesson) {
    var links = [];
    if (lesson.resource) links.push('<li><a href="' + escapeHtml(lesson.resource.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(lesson.resource.title) + '</a></li>');
    (lesson.resources || []).forEach(function (resource) {
      links.push('<li><a href="' + escapeHtml(resource.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(resource.title) + '</a></li>');
    });
    var output = "";
    if (links.length) output += '<section class="js-resource-block"><h3>Further reading</h3><ul>' + links.join("") + '</ul></section>';
    if (lesson.videos && lesson.videos.length) {
      output += '<section class="js-resource-block js-video-block"><h3>Video resources</h3><p>These are YouTube search links, not verified individual video uploads. Choose a result that matches the lesson and your preferred pace.</p><ul>' + lesson.videos.map(videoMarkup).join("") + '</ul></section>';
    }
    return output;
  }

  function quizMarkup() {
    if (state.quizScores.length && currentQuizAttempt === null) return quizResultMarkup();
    var answers = currentQuizAttempt || [];
    var html = '<section class="js-quiz" id="final-quiz"><div class="lesson-body"><h3>Final quiz · 10 questions</h3><p>Choose one answer for each question. Each answer receives immediate feedback and an explanation. You need at least ' + PASS_SCORE + ' correct answers out of 10 to pass.</p></div>';
    QUIZ.forEach(function (question, index) {
      var selected = answers[index];
      html += '<fieldset class="quiz-card' + (selected === undefined ? "" : (selected === question.correct ? " answered-correct" : " answered-wrong")) + '" id="quiz-question-' + index + '"><legend class="quiz-q"><span class="js-q-number">Question ' + (index + 1) + ' of 10</span>' + escapeHtml(question.question) + '</legend><div class="quiz-opts">';
      question.answers.forEach(function (answer, answerIndex) {
        var correctClass = selected !== undefined && answerIndex === question.correct ? " is-correct" : "";
        var wrongClass = selected === answerIndex && selected !== question.correct ? " is-wrong" : "";
        html += '<button type="button" class="quiz-opt' + correctClass + wrongClass + '" data-quiz-question="' + index + '" data-quiz-answer="' + answerIndex + '"' + (selected !== undefined ? " disabled" : "") + '><span class="opt-letter">' + String.fromCharCode(65 + answerIndex) + '</span><span>' + escapeHtml(answer) + '</span></button>';
      });
      html += '</div>';
      if (selected !== undefined) {
        html += '<p class="quiz-feedback ' + (selected === question.correct ? "good" : "bad") + '">' + (selected === question.correct ? "Correct. " : "Not quite. ") + escapeHtml(question.explanation) + '</p>';
      }
      html += '</fieldset>';
    });
    html += '<p class="js-quiz-progress" id="quizProgress" role="status">' + answers.filter(function (answer) { return answer !== undefined; }).length + ' of 10 questions answered.</p></section>';
    return html;
  }

  function quizResultMarkup() {
    var score = state.quizScores.length ? state.quizScores[state.quizScores.length - 1] : 0;
    var passed = score >= PASS_SCORE;
    return '<section class="js-quiz-result" id="final-quiz" aria-live="polite"><span class="kicker">Quiz result</span><h3>' + score + ' / 10</h3><p>' + (passed ? "You passed the final quiz. Well done!" : "You need at least " + PASS_SCORE + " correct answers to pass. Review the lessons and try again.") + '</p><button class="btn btn-primary btn-sm" type="button" id="retryQuiz">Retry quiz</button></section>';
  }

  function completionMarkup() {
    var completionDate = state.completedAt ? new Date(state.completedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "";
    return '<section class="cert-card js-completion" aria-labelledby="completionTitle"><div class="cert-seal" aria-hidden="true">✓</div><span class="kicker">Course completed</span><h2 id="completionTitle">Congratulations!</h2><p>You completed JavaScript – Complete Beginner Course. This is a learning milestone, not an accredited certificate.</p><p><strong>Completed:</strong> ' + escapeHtml(completionDate) + ' · <strong>Final quiz best:</strong> ' + quizBestScore() + ' / 10</p>'
      + '<h3>Lessons completed</h3><ul class="js-completed-list">' + LESSONS.map(function (lesson) { return "<li>" + escapeHtml(lesson.title) + "</li>"; }).join("") + '</ul>'
      + '<div class="js-completion-actions"><button type="button" class="btn btn-ghost" id="reviewCourse">Review the course</button><a class="btn btn-primary" href="courses.html#courses">Return to courses</a></div></section>';
  }

  function refreshLessonCompletion(lesson) {
    var box = document.getElementById("lessonCompletion");
    if (!box) return;
    var complete = !!state.completedLessons[lesson.id];
    var ready = allExercisesComplete(lesson);
    box.classList.toggle("locked", !complete);
    box.querySelector("h3").textContent = complete ? "Lesson completed ✓" : "Complete the lesson";
    box.querySelector("p").textContent = complete
      ? "Your lesson completion is saved on this device."
      : (ready ? "You passed all exercises. Mark this lesson complete when you are ready." : "Pass every exercise in this lesson to unlock lesson completion.");
    var button = box.querySelector("button");
    button.disabled = complete || !ready;
    button.className = "btn " + (complete ? "btn-ghost" : "btn-primary") + " btn-sm";
    button.textContent = complete ? "Completed" : "Mark lesson as completed";
  }

  function showLesson(id, scroll) {
    currentLessonId = lessonById(id).id;
    state.lastVisited = currentLessonId;
    saveState();
    renderProgress();
    var lesson = lessonById(currentLessonId);
    var index = LESSONS.indexOf(lesson);
    var reader = document.getElementById("jsLessonReader");
    var html = '<p class="lr-kicker">Lesson ' + (index + 1) + ' of 7 · JavaScript</p><h2>' + escapeHtml(lesson.title) + '</h2>'
      + '<p class="lr-sub">' + lesson.minutes + ' minutes · Beginner</p>'
      + '<div class="lr-chips"><span class="lr-chip hl">' + lesson.minutes + ' minutes</span><span class="lr-chip">' + lesson.exercises.length + ' interactive exercise' + (lesson.exercises.length > 1 ? "s" : "") + '</span></div>'
      + '<div class="objectives"><b>Learning objectives</b>' + objectiveList(lesson.objectives) + '</div><div class="lesson-body">';
    lesson.sections.forEach(function (section) { html += sectionMarkup(section); });
    html += '</div>';
    html += resourcesMarkup(lesson);
    html += '<div class="lesson-body"><h3>Practice it</h3><p>Write or adapt JavaScript in each editor below, then choose <strong>Check answer</strong>. Your code is checked as text against the learning goals; it is never executed by this page. Use hints when you need a nudge, and reset any exercise to start again.</p></div>';
    lesson.exercises.forEach(function (exercise) { html += exerciseMarkup(exercise); });
    if (lesson.id === "l7") {
      html += '<section class="js-live-project"><h3>Live counter preview</h3><p>This fixed example runs inside a sandboxed iframe. Your exercise code is not executed here.</p>'
        + '<iframe title="Working JavaScript counter example" sandbox="allow-scripts" srcdoc="' + escapeHtml(projectPreviewDocument()) + '"></iframe></section>';
    }
    var complete = !!state.completedLessons[lesson.id];
    var canComplete = allExercisesComplete(lesson);
    html += '<div class="complete-banner' + (complete ? "" : " locked") + '" id="lessonCompletion">'
      + '<h3>' + (complete ? "Lesson completed ✓" : "Complete the lesson") + '</h3><p>' + (complete ? "Your lesson completion is saved on this device." : (canComplete ? "You passed all exercises. Mark this lesson complete when you are ready." : "Pass every exercise in this lesson to unlock lesson completion.")) + '</p>'
      + '<button class="btn ' + (complete ? "btn-ghost" : "btn-primary") + ' btn-sm" type="button" id="markLessonComplete"' + (!canComplete || complete ? " disabled" : "") + '>' + (complete ? "Completed" : "Mark lesson as completed") + '</button></div>';
    if (lesson.id === "l7") html += quizMarkup();
    html += '<div class="lesson-footer-nav">' + (index > 0 ? '<button type="button" class="btn btn-ghost" data-nav="prev">← Previous lesson</button>' : '<span></span>')
      + (index < LESSONS.length - 1 ? '<button type="button" class="btn btn-primary" data-nav="next">Next lesson →</button>' : '<a class="btn btn-ghost" href="courses.html#courses">All courses</a>') + '</div>';
    reader.innerHTML = html;
    wireLesson(lesson);
    if (scroll) {
      var y = reader.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });
    }
  }

  function projectPreviewDocument() {
    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font-family:system-ui,sans-serif;background:#f4f6fa;color:#172033;display:grid;place-items:center;min-height:100vh;margin:0}.app{text-align:center;background:white;padding:28px;border-radius:16px;box-shadow:0 12px 35px #0f172a18}h1{font-size:22px}#counter{font-size:42px;margin:12px}button{padding:10px 16px;margin:4px;border:0;border-radius:8px;background:#4f63d8;color:white;font-size:16px;cursor:pointer}#message{min-height:24px;color:#287a54}</style></head><body><main class="app"><h1>My JavaScript Counter</h1><h2 id="counter">0</h2><button id="minus" aria-label="Decrease counter">-</button><button id="plus" aria-label="Increase counter">+</button><button id="reset">Reset</button><p id="message" aria-live="polite"></p></main><script>let count=0;const counter=document.getElementById("counter");const message=document.getElementById("message");function updateCounter(){counter.textContent=count;if(count>=10){message.textContent="You reached 10!"}else{message.textContent=""}}document.getElementById("plus").addEventListener("click",function(){count++;updateCounter()});document.getElementById("minus").addEventListener("click",function(){count--;updateCounter()});document.getElementById("reset").addEventListener("click",function(){count=0;updateCounter()});</script></body></html>';
  }

  function showExerciseFeedback(exercise, code, passed, lesson) {
    var results = exercise.checks.map(function (check) {
      var success = check.pattern ? check.pattern.test(code) : !!check.test(code);
      return { label: check.label, success: success, hint: check.hint };
    });
    var allPassed = results.every(function (result) { return result.success; });
    var feedback = document.getElementById("feedback-" + exercise.id);
    feedback.innerHTML = '<div class="js-check-summary ' + (allPassed ? "success" : "needs-work") + '">' + (allPassed ? "Correct — all learning goals passed." : "Not quite yet — use the feedback below to improve your answer.") + '</div>'
      + '<ul class="js-check-list">' + results.map(function (result) {
        return '<li class="' + (result.success ? "pass" : "fail") + '"><b>' + (result.success ? "✓ " : "✕ ") + escapeHtml(result.label) + '</b>' + (result.success ? "" : '<span>' + result.hint + '</span>') + '</li>';
      }).join("") + '</ul>';
    if (allPassed && !passed) {
      state.completedExercises[exercise.id] = true;
      saveState();
    }
    if (!allPassed && passed) {
      state.completedExercises[exercise.id] = false;
      state.completedLessons[lesson.id] = false;
      if (!courseComplete()) state.completedAt = null;
      saveState();
    }
    refreshLessonCompletion(lesson);
    return allPassed;
  }

  function wireLesson(lesson) {
    lesson.exercises.forEach(function (exercise) {
      var textarea = document.getElementById("answer-" + exercise.id);
      textarea.addEventListener("input", function () {
        state.answers[exercise.id] = textarea.value;
        saveState();
      });

      document.querySelector('[data-check="' + exercise.id + '"]').addEventListener("click", function () {
        var passedBefore = !!state.completedExercises[exercise.id];
        var passed = showExerciseFeedback(exercise, textarea.value, passedBefore, lesson);
        var card = document.getElementById("exercise-" + exercise.id);
        var badge = card.querySelector(".done-badge");
        if (passed && !badge) card.querySelector(".ex-head").insertAdjacentHTML("beforeend", '<span class="done-badge">✓ Completed</span>');
        if (!passed && badge) badge.remove();
        renderProgress();
        refreshLessonCompletion(lesson);
      });

      document.querySelector('[data-hint="' + exercise.id + '"]').addEventListener("click", function () {
        var hint = document.getElementById("hint-" + exercise.id);
        var next = hintIndexes[exercise.id] || 0;
        var hintText = exercise.hints[Math.min(next, exercise.hints.length - 1)];
        hint.innerHTML = "<strong>Hint " + (Math.min(next, exercise.hints.length - 1) + 1) + " of " + exercise.hints.length + ":</strong> " + hintText;
        hint.hidden = false;
        hintIndexes[exercise.id] = Math.min(next + 1, exercise.hints.length - 1);
      });

      document.querySelector('[data-reset="' + exercise.id + '"]').addEventListener("click", function () {
        textarea.value = exercise.starter;
        state.answers[exercise.id] = exercise.starter;
        delete state.completedExercises[exercise.id];
        state.completedLessons[lesson.id] = false;
        if (!courseComplete()) state.completedAt = null;
        saveState();
        var hint = document.getElementById("hint-" + exercise.id);
        hint.hidden = true;
        hint.textContent = "";
        hintIndexes[exercise.id] = 0;
        document.getElementById("feedback-" + exercise.id).textContent = "";
        var badge = document.querySelector("#exercise-" + exercise.id + " .done-badge");
        if (badge) badge.remove();
        renderProgress();
        refreshLessonCompletion(lesson);
      });
    });

    var markButton = document.getElementById("markLessonComplete");
    if (markButton) {
      markButton.addEventListener("click", function () {
        if (!allExercisesComplete(lesson)) return;
        state.completedLessons[lesson.id] = true;
        saveState();
        showLesson(lesson.id, false);
      });
    }

    document.querySelectorAll("[data-nav]").forEach(function (button) {
      button.addEventListener("click", function () {
        var index = LESSONS.indexOf(lesson);
        showLesson(LESSONS[index + (button.getAttribute("data-nav") === "next" ? 1 : -1)].id, true);
      });
    });

    document.querySelectorAll("[data-quiz-question]").forEach(function (button) {
      button.addEventListener("click", function () {
        var questionIndex = Number(button.getAttribute("data-quiz-question"));
        var answerIndex = Number(button.getAttribute("data-quiz-answer"));
        var answers = currentQuizAttempt || [];
        if (answers[questionIndex] !== undefined) return;
        answers[questionIndex] = answerIndex;
        currentQuizAttempt = answers;
        state.quizAnswers = answers;
        state.quizActive = true;
        var question = QUIZ[questionIndex];
        var correct = answerIndex === question.correct;
        var fieldset = document.getElementById("quiz-question-" + questionIndex);
        fieldset.classList.add(correct ? "answered-correct" : "answered-wrong");
        fieldset.querySelectorAll("[data-quiz-answer]").forEach(function (option) {
          var optionIndex = Number(option.getAttribute("data-quiz-answer"));
          option.disabled = true;
          if (optionIndex === question.correct) option.classList.add("is-correct");
          else if (optionIndex === answerIndex) option.classList.add("is-wrong");
        });
        var explanation = document.createElement("p");
        explanation.className = "quiz-feedback " + (correct ? "good" : "bad");
        explanation.textContent = (correct ? "Correct. " : "Not quite. ") + question.explanation;
        fieldset.appendChild(explanation);
        var answered = answers.filter(function (answer) { return answer !== undefined; }).length;
        var progress = document.getElementById("quizProgress");
        if (answered === QUIZ.length) {
          var score = answers.reduce(function (sum, answer, index) { return sum + (answer === QUIZ[index].correct ? 1 : 0); }, 0);
          state.quizScores.push(score);
          state.quizAnswers = [];
          state.quizActive = false;
          currentQuizAttempt = null;
          saveState();
          showLesson("l7", false);
          document.getElementById("final-quiz").scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          progress.textContent = answered + " of 10 questions answered.";
          saveState();
        }
      });
    });

    var retryButton = document.getElementById("retryQuiz");
    if (retryButton) {
      retryButton.addEventListener("click", function () {
        currentQuizAttempt = [];
        state.quizAnswers = [];
        state.quizActive = true;
        saveState();
        showLesson("l7", true);
      });
    }
  }

  function renderCompletionScreen() {
    var container = document.getElementById("jsCompletionScreen");
    if (!container) return;
    if (courseComplete()) {
      container.hidden = false;
      container.innerHTML = completionMarkup();
      var review = document.getElementById("reviewCourse");
      if (review) review.addEventListener("click", function () { showLesson("l1", true); });
    } else {
      container.hidden = true;
      container.innerHTML = "";
    }
  }

  function updateCatalogueProgress() {
    var done = LESSONS.filter(function (lesson) { return !!state.completedLessons[lesson.id]; }).length;
    var bar = document.getElementById("prog-js-bar");
    if (bar) {
      var exerciseDone = LESSONS.reduce(function (total, lesson) {
        return total + lesson.exercises.filter(function (exercise) { return !!state.completedExercises[exercise.id]; }).length;
      }, 0);
      var totalExercises = LESSONS.reduce(function (total, lesson) { return total + lesson.exercises.length; }, 0);
      var quizDone = quizHasPassed() ? QUIZ.length : quizBestScore();
      var percent = Math.round((done + exerciseDone + quizDone) / (LESSONS.length + totalExercises + QUIZ.length) * 100);
      bar.style.width = percent + "%";
      document.getElementById("prog-js-label").textContent = percent === 100 ? "Completed ✓" : (done || exerciseDone || quizDone ? "In progress · " + done + " of 7 lessons" : "Not started");
      document.getElementById("prog-js-pct").textContent = percent + "%";
    }
  }

  document.getElementById("jsResetProgress").addEventListener("click", function () {
    if (!window.confirm("Reset all JavaScript course progress, exercise answers and quiz scores?")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      showStorageNotice("This browser could not clear saved progress. The current page will still reset.");
    }
    state = defaultState();
    currentQuizAttempt = [];
    hintIndexes = {};
    saveState();
    showLesson("l1", true);
  });

  document.getElementById("jsStartCourse").addEventListener("click", function () {
    showLesson(state.lastVisited || "l1", true);
  });

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      state = loadState();
      currentLessonId = state.lastVisited || "l1";
      renderProgress();
      updateCatalogueProgress();
      showLesson(currentLessonId, false);
    }
  });

  renderProgress();
  updateCatalogueProgress();
  showLesson(currentLessonId, false);
  if (courseComplete()) renderCompletionScreen();
})();
