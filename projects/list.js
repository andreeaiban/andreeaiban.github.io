/* Every project on the front page, from complex to simple. The first one is the city, which has a panel of its own at the top.
   To add one: copy a block, put it where it belongs by complexity, change the words, and put its page in this folder.
   title  the name          text   one short sentence
   made   the language      link   a page in this folder, or a full address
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
    room: "index"
  },
  {
    title: "Algorithm Race",
    text: "Sorting, searching, text matching and graph algorithms, built by hand and timed against each other.",
    made: "Python",
    link: "algorithm-race.html",
    color: "violet",
    room: "race"
  },
  {
    title: "Pascal Analyzer",
    text: "Reads code written in Pascal, breaks it into pieces and checks the grammar.",
    made: "Java and C++",
    link: "pascal-analyzer.html",
    color: "aqua",
    room: "pascal"
  },
  {
    title: "Database Systems",
    text: "An email system in SQL: roles that decide who may read or change mail, transactions, and a backup before anything is deleted.",
    made: "SQL",
    link: "database-systems.html",
    color: "aqua",
    room: "database"
  },
  {
    title: "Operating Systems",
    text: "One bank account, 200 threads. Without a lock, money goes missing; with one, it stays. Plus a queue shared by many threads.",
    made: "Java",
    link: "race-condition.html",
    color: "green",
    room: "bank"
  },
  {
    title: "B.A.N.K.A Rewards Store",
    text: "A clothing store rewards program, built around five classic design patterns.",
    made: "Java",
    link: "rewards-store.html",
    color: "pink",
    room: "store"
  },
  {
    title: "Data Structures",
    text: "Stacks, queues and a search tree built from raw nodes, then used in a bank that finds customers by name or account number.",
    made: "Java",
    link: "data-structures.html",
    color: "violet",
    room: "tree"
  },
  {
    title: "Stranger Things Retro Game",
    text: "My first programming project. Play it on the arcade machine and try to find Will.",
    made: "Java",
    link: "stranger-things-retro-game.html",
    color: "pink",
    room: "arcade"
  },
  {
    title: "MIPS Decoder",
    text: "Turns raw machine code back into instructions a person can read.",
    made: "Java",
    link: "mips-decoder.html",
    color: "aqua",
    room: "chip"
  },
  {
    title: "GroceryGO",
    text: "An online grocery store with categories, a cart and order pages.",
    made: "HTML, CSS and JavaScript",
    link: "grocery-go.html",
    color: "white",
    room: "grocery"
  },
  {
    title: "Password Guesser",
    text: "Guesses a password by brute force, to show why length matters so much.",
    made: "Python",
    link: "password-cracker.html",
    color: "violet",
    room: "guess"
  },
];
