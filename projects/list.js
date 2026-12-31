/* Every project on the front page, from complex to simple. The first one is the city, which has a panel of its own at the top.
   To add one: copy a block, put it where it belongs by complexity, change the words, and put its page in this folder.
   title  the name          text   one short sentence
   made   the language      link   a page in this folder, or a full address
   year   when it was built learned, blue, red   the fundamentals, and what blue and red teams do with them
   color  its light: green, violet, pink, aqua or white
   room   the picture in rooms.js. Leave it out and the project gets a small rack of servers */
window.PROJECTS = [
  {
    title: "Internet City",
    text: "A city you can explore. Every street, train, cloud and building stands for a real networking or security idea, down to the dark web below it.",
    made: "JavaScript",
    link: "internet-city.html#world"
  },
  {
    title: "Index Replication",
    text: "Type what you want to invest in, and it builds a small stock portfolio that tries to follow the S&P 500.",
    made: "Python",
    link: "index-replication.html",
    color: "green",
    room: "index",
    year: 2022,
    learned: "K-Means clustering, correlation and turning plain text into data.",
    blue: "Group logins or hosts by behavior, then look at the ones that fit nowhere.",
    red: "Know how a model sorts its data, to test how a detection model can be fooled."
  },
  {
    title: "Algorithm Race",
    text: "Sorting, searching, text matching and graph algorithms, built by hand and timed against each other.",
    made: "Python",
    link: "algorithm-race.html",
    color: "violet",
    room: "race",
    year: 2022,
    learned: "Big O, sorting, text matching and shortest paths, all measured.",
    blue: "Matching patterns at speed is how Snort and YARA rules search traffic and files.",
    red: "BloodHound uses shortest paths to find the way to domain admin."
  },
  {
    title: "Pascal Analyzer",
    text: "Reads code written in Pascal, breaks it into pieces and checks the grammar.",
    made: "Java and C++",
    link: "pascal-analyzer.html",
    color: "aqua",
    room: "pascal",
    year: 2023,
    learned: "Tokens, regular expressions, grammar rules and error checks.",
    blue: "Parse raw logs, write regex detections and take obfuscated scripts apart.",
    red: "Injection works where a parser mistakes input for code. Find that place."
  },
  {
    title: "Database Systems",
    text: "An email system in SQL: roles that decide who may read or change mail, transactions, and a backup before anything is deleted.",
    made: "SQL",
    link: "database-systems.html",
    color: "aqua",
    room: "database",
    year: 2023,
    learned: "Schema design, SQL, roles and grants, transactions and isolation.",
    blue: "Give each role only the access it needs, and hunt through logs with queries.",
    red: "Know how a query is built, to find SQL injection and accounts with too many rights."
  },
  {
    title: "Operating Systems",
    text: "One bank account, 200 threads. Without a lock, money goes missing; with one, it stays. Plus a queue shared by many threads.",
    made: "Java",
    link: "race-condition.html",
    color: "green",
    room: "bank",
    year: 2023,
    learned: "Threads, shared memory, race conditions, locks and conditions.",
    blue: "Catch race conditions (CWE-362) in code review, before they ship.",
    red: "Test the gap between check and use: one coupon, sent many times at once."
  },
  {
    title: "B.A.N.K.A Rewards Store",
    text: "A clothing store rewards program, built around five classic design patterns.",
    made: "Java",
    link: "rewards-store.html",
    color: "pink",
    room: "store",
    year: 2023,
    learned: "Object-oriented design, five patterns, unit and component tests.",
    blue: "Build detections and playbooks like software: small parts, each one tested.",
    red: "Test the business logic: discounts that stack, points that count twice."
  },
  {
    title: "Data Structures",
    text: "Stacks, queues and a search tree built from raw nodes, then used in a bank that finds customers by name or account number.",
    made: "Java",
    link: "data-structures.html",
    color: "violet",
    room: "tree",
    year: 2021,
    learned: "Linked nodes, stacks, queues and binary search trees.",
    blue: "An EDR process tree is a tree: walk from child to parent to find the root cause.",
    red: "Exploits corrupt data structures in memory, such as the call stack and the heap."
  },
  {
    title: "Stranger Things Retro Game",
    text: "My first programming project. Play it on the arcade machine and try to find Will.",
    made: "Java",
    link: "stranger-things-retro-game.html",
    color: "pink",
    room: "arcade",
    year: 2021,
    learned: "Objects, loops, keyboard events, collisions and game state.",
    blue: "Detection rules track events and state too: first this, then that, within a minute.",
    red: "Change what a program trusts on your side, like a score, and see if it notices."
  },
  {
    title: "MIPS Decoder",
    text: "Turns raw machine code back into instructions a person can read.",
    made: "Java",
    link: "mips-decoder.html",
    color: "aqua",
    room: "chip",
    year: 2022,
    learned: "Binary, hex, registers and how a processor reads instructions.",
    blue: "Read disassembled malware when there is no source code.",
    red: "Reverse engineering and shellcode both start with what each byte does."
  },
  {
    title: "GroceryGO",
    text: "An online grocery store with categories, a cart and order pages.",
    made: "HTML, CSS and JavaScript",
    link: "grocery-go.html",
    color: "white",
    room: "grocery",
    year: 2022,
    learned: "HTML, the DOM, browser events and a small web server.",
    blue: "Know what a normal web request looks like, and never trust a price from the browser.",
    red: "Change the cart on its way to the server, or look for script injection (XSS)."
  },
  {
    title: "Password Guesser",
    text: "Guesses a password by brute force, to show why length matters so much.",
    made: "Python",
    link: "password-cracker.html",
    color: "violet",
    room: "guess",
    year: 2022,
    learned: "Loops, character sets and how fast combinations grow.",
    blue: "Set long passwords, lockouts and MFA, and alert on many failed logins.",
    red: "Know when brute force is hopeless and password spraying is the better test."
  },
];
