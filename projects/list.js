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
    learned: "Grouping by behavior: K-Means turns stocks into points and finds the ones that move alike.",
    blue: "Group accounts the same way. The one far from every group is the first to check.",
    red: "Change your behavior a little each day, until the model learns the attack as normal."
  },
  {
    title: "Algorithm Race",
    text: "Sorting, searching, text matching and graph algorithms, built by hand and timed against each other.",
    made: "Python",
    link: "algorithm-race.html",
    color: "violet",
    room: "race",
    year: 2022,
    learned: "The cost of an answer: sorting, text matching and shortest paths, timed against each other.",
    blue: "Search traffic for a signature. The better algorithm keeps up with a busy network.",
    red: "Use Dijkstra on a company network to find the shortest way to domain admin."
  },
  {
    title: "Pascal Analyzer",
    text: "Reads code written in Pascal, breaks it into pieces and checks the grammar.",
    made: "Java and C++",
    link: "pascal-analyzer.html",
    color: "aqua",
    room: "pascal",
    year: 2023,
    learned: "Parsing: cut text into tokens, give each one a type, check the order.",
    blue: "Take a disguised PowerShell command apart, so one simple rule catches every version.",
    red: "Write an attack that the filter reads one way and the database another."
  },
  {
    title: "Database Systems",
    text: "An email system in SQL: roles that decide who may read or change mail, transactions, and a backup before anything is deleted.",
    made: "SQL",
    link: "database-systems.html",
    color: "aqua",
    room: "database",
    year: 2023,
    learned: "Queries and rights: tables, joins, roles, transactions and backups.",
    blue: "Ask the login table the right question to find brute force, spraying and the way in.",
    red: "Turn a login box into a query of your own with one quote (SQL injection)."
  },
  {
    title: "Operating Systems",
    text: "One bank account, 200 threads. Without a lock, money goes missing; with one, it stays. Plus a queue shared by many threads.",
    made: "Java",
    link: "race-condition.html",
    color: "green",
    room: "bank",
    year: 2023,
    learned: "Sharing: threads, locks, and a queue where fast ones wait for slow ones.",
    blue: "Size the queue in front of your alerts, so a flood cannot push out the real one.",
    red: "Use the gap between check and pay: one gift card, spent many times at once."
  },
  {
    title: "B.A.N.K.A Rewards Store",
    text: "A clothing store rewards program, built around five classic design patterns.",
    made: "Java",
    link: "rewards-store.html",
    color: "pink",
    room: "store",
    year: 2023,
    learned: "Small parts with one job each: five design patterns, unit and component tests.",
    blue: "Plug detection rules in as observers, without touching the shop itself.",
    red: "Look between the parts. One method pays all your points and takes only 1,000."
  },
  {
    title: "Data Structures",
    text: "Stacks, queues and a search tree built from raw nodes, then used in a bank that finds customers by name or account number.",
    made: "Java",
    link: "data-structures.html",
    color: "violet",
    room: "tree",
    year: 2021,
    learned: "Shape: nodes that point to nodes, as stacks, queues and a search tree.",
    blue: "Walk up a process tree, from the alert to the document that started it all.",
    red: "Send names in sorted order, and a fast tree becomes one long, slow line."
  },
  {
    title: "Stranger Things Retro Game",
    text: "My first programming project. Play it on the arcade machine and try to find Will.",
    made: "Java",
    link: "stranger-things-retro-game.html",
    color: "pink",
    room: "arcade",
    year: 2021,
    learned: "State: a loop that remembers health, hearts and position, and reacts to events.",
    blue: "Write a rule that remembers: three failed logins, then a success, is an alert.",
    red: "Change the score on your own computer and see if the server believes it."
  },
  {
    title: "MIPS Decoder",
    text: "Turns raw machine code back into instructions a person can read.",
    made: "Java",
    link: "mips-decoder.html",
    color: "aqua",
    room: "chip",
    year: 2022,
    learned: "Everything is bits: the first six decide how to read the other 26.",
    blue: "Decode the firmware of three devices and find the one changed instruction.",
    red: "Flip a single bit in a login check, and the wrong password opens the door."
  },
  {
    title: "GroceryGO",
    text: "An online grocery store with categories, a cart and order pages.",
    made: "HTML, CSS and JavaScript",
    link: "grocery-go.html",
    color: "white",
    room: "grocery",
    year: 2022,
    learned: "The browser belongs to the visitor: HTML, the DOM, events and a small server.",
    blue: "Check every order again on the server: price, amount and item.",
    red: "Change the price in your own browser, then order minus ten oranges."
  },
  {
    title: "Password Guesser",
    text: "Guesses a password by brute force, to show why length matters so much.",
    made: "Python",
    link: "password-cracker.html",
    color: "violet",
    room: "guess",
    year: 2022,
    learned: "How fast possibilities grow: every extra character means 100 times more work.",
    blue: "Count failed logins per address too, or password spraying stays invisible.",
    red: "Guess like people think: a word, a capital letter, a year, an exclamation mark."
  },
];
