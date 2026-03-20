let puzzles = [
  // LEVEL 1-2: BASIC SELECT & WHERE (Easy)
  {
    difficulty: "Easy",
    category: "SELECT",
    q: "Select all students from the 'students' table",
    hint: "Use SELECT * and FROM keywords",
    a: ["select * from students;", "select*from students;"],
    explanation: "Basic SELECT query retrieves all rows and columns from a table."
  },
  
  {
    difficulty: "Easy",
    category: "WHERE",
    q: "Find all students with marks greater than 80",
    hint: "Use WHERE with comparison operator >",
    a: ["select * from students where marks > 80;", "select * from students where marks>80;"],
    explanation: "WHERE clause filters rows based on conditions."
  },

  // LEVEL 3-4: JOINS (Medium)
  {
    difficulty: "Medium",
    category: "JOIN",
    q: "Get student names and their course names (students and courses tables have course_id as common key). Use INNER JOIN.",
    hint: "Use INNER JOIN ON with join condition",
    a: ["select students.name, courses.name from students inner join courses on students.course_id=courses.id;",
        "select students.name,courses.name from students inner join courses on students.course_id=courses.id;",
        "select s.name, c.name from students s inner join courses c on s.course_id=c.id;"],
    explanation: "INNER JOIN returns only matching records from both tables."
  },

  {
    difficulty: "Medium",
    category: "JOIN",
    q: "Get all students and their courses (including students with no course). Use LEFT JOIN.",
    hint: "LEFT JOIN keeps all rows from left table",
    a: ["select students.name, courses.name from students left join courses on students.course_id=courses.id;",
        "select s.name, c.name from students s left join courses c on s.course_id=c.id;"],
    explanation: "LEFT JOIN returns all rows from left table and matching rows from right table."
  },

  // LEVEL 5-6: AGGREGATION & GROUP BY (Medium)
  {
    difficulty: "Medium",
    category: "GROUP BY",
    q: "Get total marks per student (group by student_id, sum marks from marks table)",
    hint: "Use GROUP BY with SUM aggregate function",
    a: ["select student_id, sum(marks) from marks group by student_id;",
        "select student_id,sum(marks) from marks group by student_id;"],
    explanation: "GROUP BY aggregates data and SUM calculates totals."
  },

  {
    difficulty: "Medium",
    category: "GROUP BY",
    q: "Get average marks per subject where average > 70 (subjects table with marks column)",
    hint: "Use GROUP BY with HAVING and AVG function",
    a: ["select subject, avg(marks) from subjects group by subject having avg(marks) > 70;",
        "select subject,avg(marks) from subjects group by subject having avg(marks)>70;"],
    explanation: "HAVING filters grouped results, while WHERE filters before grouping."
  },

  // LEVEL 7-8: SET OPERATIONS (Medium-Hard)
  {
    difficulty: "Medium",
    category: "SET OPERATIONS",
    q: "Get names from students and names from instructors (combine both name lists using UNION)",
    hint: "Use UNION to combine two SELECT queries",
    a: ["select name from students union select name from instructors;",
        "select name from students union select name from instructors;"],
    explanation: "UNION combines result sets and removes duplicates."
  },

  {
    difficulty: "Hard",
    category: "SET OPERATIONS",
    q: "Find students who are also instructors (common names in both tables using INTERSECT)",
    hint: "Use INTERSECT to find common rows",
    a: ["select name from students intersect select name from instructors;",
        "select name from students intersect select name from instructors;"],
    explanation: "INTERSECT returns only rows that exist in both result sets."
  },

  // LEVEL 9-10: SUBQUERIES (Hard)
  {
    difficulty: "Hard",
    category: "SUBQUERY",
    q: "Get students with marks greater than average marks (use subquery for average)",
    hint: "Subquery calculates average first",
    a: ["select * from students where id in (select student_id from marks where marks > (select avg(marks) from marks));",
        "select * from students where id in (select student_id from marks where marks>(select avg(marks) from marks));"],
    explanation: "Subqueries allow nested queries to solve complex problems."
  },

  {
    difficulty: "Hard",
    category: "SUBQUERY",
    q: "Find top 3 courses with highest enrollment (use COUNT and LIMIT)",
    hint: "Use GROUP BY, ORDER BY DESC, and LIMIT",
    a: ["select course_id, count(*) from students group by course_id order by count(*) desc limit 3;",
        "select course_id,count(*) from students group by course_id order by count(*)desc limit 3;"],
    explanation: "Complex queries combine multiple concepts: GROUP BY, ORDER BY, and LIMIT."
  },

  // LEVEL 11-12: TRANSACTIONS (Hard)
  {
    difficulty: "Hard",
    category: "TRANSACTION",
    q: "Start a transaction to ensure data integrity",
    hint: "Use START TRANSACTION or BEGIN",
    a: ["start transaction;", "begin transaction;", "begin;"],
    explanation: "Transactions ensure a group of operations are completed atomically."
  },

  {
    difficulty: "Hard",
    category: "TRANSACTION",
    q: "Commit a transaction to save changes",
    hint: "Use COMMIT keyword",
    a: ["commit;"],
    explanation: "COMMIT saves all changes made during the transaction permanently."
  }
];