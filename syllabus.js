/* Source: user-supplied ICAR T-3/T-4 notification, Annexure I pp. 2-3,
   Annexure II pp. 4-5, and Functional Group J pp. 33-35. */
window.ICAR_SYLLABUS = {
  prelim: [
    {
      id: 'p1-gk', title: 'General Knowledge', mark: '25 questions · 25 marks', groups: [
        ['General awareness', ['Environment around us and its application to society']],
        ['Current affairs & everyday science', ['Current events', 'Everyday observations and experience in their scientific aspect at graduate level']],
        ['India & neighbouring countries', ['History', 'Culture', 'Geography', 'Economic science', 'General policy', 'Scientific research']]
      ]
    },
    {
      id: 'p1-english', title: 'General English', mark: '25 questions · 25 marks', note: 'The notification names broad skills, not a detailed topic list. These study items break those skills into practical checklist steps.', groups: [
        ['Correct English usage', ['Sentence structure and word order', 'Parts of speech and their use', 'Subject–verb agreement', 'Verb forms and tense consistency', 'Articles, prepositions and conjunctions', 'Pronoun and modifier use', 'Punctuation and spelling', 'Vocabulary and choosing the right word', 'Find and correct errors in a sentence']],
        ['Basic comprehension', ['Read a short passage and identify its main idea', 'Find supporting details in a passage', 'Draw an inference from a passage', 'Understand a word from its context', 'Identify tone or purpose', 'Summarise a short passage']],
        ['Writing ability', ['Construct a clear sentence', 'Rewrite a sentence without changing its meaning', 'Organise ideas in a short paragraph', 'Use correct grammar and vocabulary in context', 'Edit and proofread a short piece of writing']]
      ]
    },
    {
      id: 'p1-quant', title: 'Quantitative Aptitude', mark: '25 questions · 25 marks', groups: [
        ['Number sense', ['Whole numbers', 'Decimals and fractions', 'Relationships between numbers', 'Percentage', 'Ratio and proportion', 'Square roots', 'Averages']],
        ['Commercial arithmetic', ['Interest', 'Profit and loss', 'Discount', 'Partnership business', 'Mixture and alligation']],
        ['Work & motion', ['Time and distance', 'Time and work']],
        ['Algebra', ['Basic school algebraic identities', 'Elementary surds', 'Graphs of linear equations']],
        ['Geometry · triangles & circles', ['Triangle and its various kinds of centres', 'Congruence and similarity of triangles', 'Circle and its chords', 'Tangents and angles subtended by chords', 'Common tangents to two or more circles']],
        ['Geometry · other shapes', ['Quadrilateral', 'Regular polygons']],
        ['Mensuration · solids', ['Right prism', 'Right circular cone', 'Right circular cylinder', 'Sphere and hemispheres', 'Rectangular parallelepiped', 'Regular right pyramid with triangular or square base']],
        ['Trigonometry', ['Trigonometric ratios', 'Degree and radian measures', 'Standard identities', 'Complementary angles', 'Heights and distances']],
        ['Data interpretation', ['Histogram', 'Frequency polygon', 'Bar diagram', 'Pie chart']]
      ]
    },
    {
      id: 'p1-agri', title: 'General Agriculture', mark: '25 questions · 25 marks', groups: [
        ['Agro-ecosystems & farm systems', ['Agronomic principles and practices', 'Agrometeorology', 'Dryland farming', 'Agroforestry', 'Soil testing and fertility management', 'Integrated farming systems', 'Climate change and its impact on Indian agriculture', 'Types and systems of farming and factors affecting them', 'Agricultural price policy', 'Crop insurance']],
        ['Crops & plant science', ['Cereal crops, pulses, oilseeds, forage crops and horticultural crops', 'Principles of plant breeding', 'Seed production', 'Tissue culture', 'Plant propagation techniques', 'Major diseases and management: rice, wheat, maize, sugarcane, potato, citrus and papaya', 'Weeds and their management']],
        ['Animal science & fisheries', ['Concept of animal breeding', 'Animal cloning', 'Basics of animal health', 'Livestock production', 'Poultry and duckery', 'Small ruminants', 'Beekeeping', 'Fresh water and marine fish resources']],
        ['Agricultural engineering & technology', ['Farm machinery', 'Agri-energy', 'Ergonomics and women-friendly equipment', 'Post-harvest technology', 'Information and communication technologies in agriculture', 'Agri-business']],
        ['Agriculture & rural society', ['Socioeconomic aspects of agriculture and allied sectors', 'Role of ICAR, NAARM and Agricultural Universities', 'Indigenous Knowledge Systems in Agriculture', 'Role of KVKs in disseminating agricultural technologies', 'NGO and self-help group approach to rural development', 'Human resource development in agricultural research', 'Role of cooperatives in agricultural economy', 'New Education Policy 2020']],
        ['Acts, regulation & authorities', ['Seed Act, 1966', 'Protection of Plant Varieties and Farmers’ Rights Act, 2001', 'Biodiversity Act, 2002 and 2023 amendment', 'Insecticide Act, 1968', 'Plant Quarantine (Order), 2003', 'National Biodiversity Authority', 'PPV&FR Authority', 'DPPQ&S']],
        ['International agricultural organisations', ['CIMMYT', 'IRRI', 'ICRISAT', 'IIAT', 'CIAT', 'IWMI', 'ICARDA']]
      ]
    }
  ],
  mains: [
    { id: 'p2-os', title: 'Operating System Concepts', groups: [
      ['Process management', ['Inter-process communication', 'Process scheduling']],
      ['Memory management', ['Swapping', 'Virtual memory', 'Paging', 'Segmentation']],
      ['Device management', ['Deadlocks', 'Semaphores']],
      ['File systems', ['Files and directories', 'Security and protection mechanisms']],
      ['Distributed systems', ['Distributed operating systems']]
    ]},
    { id: 'p2-network', title: 'Computer Networking', groups: [
      ['Network foundations', ['Types of networks', 'Network topologies', 'Network management', 'Data transmission']],
      ['Models, standards & services', ['ISO-OSI reference model', 'TCP/IP reference model', 'Internet standards and services']],
      ['Network security', ['Cryptography', 'Data compression', 'Authentication', 'Firewalls']]
    ]},
    { id: 'p2-dbms', title: 'Database Management Systems (DBMS)', groups: [
      ['DBMS foundations', ['DBMS definition and features', 'Data models']],
      ['Relational databases', ['Relational database structure', 'Relational algebra', 'Relational calculus', 'Database design', 'Normalization']],
      ['Reliability & performance', ['Concurrency control', 'Security and integrity', 'Query processing', 'Query optimization', 'Indexes', 'Backup and recovery']],
      ['Distributed databases & languages', ['Distributed database concepts, architecture and design', 'SQL', 'PL/SQL']]
    ]},
    { id: 'p2-software', title: 'Software Engineering', groups: [
      ['Requirements & process', ['Requirement analysis and specification', 'Software development phases', 'Software process models']],
      ['Project management', ['Project and team structure', 'Metrics and measurement', 'Gantt charts', 'PERT', 'CPM']],
      ['Quality & delivery', ['Software quality factors', 'Coding tools', 'Software testing', 'Software maintenance', 'CASE tools']]
    ]},
    { id: 'p2-ds', title: 'Data Structures & Programming Languages', note: 'C++ · Java · Python', groups: [
      ['Core structures', ['Character and string manipulation', 'Linear lists', 'Stacks', 'Queues', 'Heaps', 'Linked lists', 'Arrays', 'Trees', 'Graphs']],
      ['Algorithms', ['Sorting algorithms', 'Searching algorithms', 'Flowcharts', 'Computer algorithms']],
      ['Programming concepts', ['Encapsulation', 'Inheritance', 'Polymorphism', 'Control structures', 'Pointers', 'Dynamic memory', 'File management']]
    ]},
    { id: 'p2-web', title: 'Website Development', note: 'HTML · JavaScript · CSS · CMS · .NET · JSP · PHP', groups: [
      ['HTML', ['Web technologies overview', 'HTML structure and formatting', 'Tables and forms', 'Semantic HTML5']],
      ['CSS', ['CSS syntax and selectors', 'Styling and layout', 'Responsive design']],
      ['JavaScript', ['Functions', 'DOM', 'Events', 'Async operations', 'Data formats']],
      ['Platforms & server-side development', ['WordPress, Joomla and Drupal basics', '.NET web development framework overview', 'JSP syntax and role in Java web apps', 'PHP server-side scripting', 'PHP database interaction']],
      ['Web quality', ['Web security', 'Performance optimization']]
    ]},
    { id: 'p2-mobile', title: 'Mobile Application Development', groups: [
      ['Platforms & lifecycle', ['Mobile computing', 'Android, iOS and cross-platform platforms', 'Application development life cycle (ADLC)']],
      ['Design & frameworks', ['UI/UX design principles', 'React Native', 'Flutter']],
      ['Tools & languages', ['Android Studio', 'Xcode, IDEs and SDKs', 'Java', 'Kotlin', 'Swift']],
      ['App capabilities & release', ['Networking and APIs', 'Database integration', 'Multimedia and graphics', 'App security', 'Testing and debugging', 'Deployment and monetization']]
    ]},
    { id: 'p2-admin', title: 'Linux / Windows Server System Administration', groups: [
      ['System foundations', ['OS fundamentals', 'Command-line proficiency']],
      ['Server operations', ['Server roles', 'Installation and configuration', 'User and group management', 'Networking and security']],
      ['Reliability & support', ['System logging and monitoring', 'Backup and recovery', 'Virtualization', 'Troubleshooting and debugging']]
    ]},
    { id: 'p2-dba', title: 'Database Administration', groups: [
      ['Database platforms & design', ['Relational databases', 'NoSQL databases', 'Data models and modelling', 'Database architecture']],
      ['Administration', ['SQL fundamentals and advanced concepts', 'DBMS management', 'Installation and configuration', 'Performance tuning', 'Security']],
      ['Operations & platforms', ['Backup and recovery', 'Monitoring', 'Troubleshooting', 'Oracle', 'MySQL', 'SQL Server', 'PostgreSQL']]
    ]},
    { id: 'p2-ai', title: 'Artificial Intelligence (AI) Technologies', groups: [
      ['AI foundations', ['AI concepts and applications', 'AI ethics and challenges']],
      ['Machine learning algorithms', ['Linear regression', 'Logistic regression', 'Decision trees', 'k-NN', 'SVM', 'Naive Bayes', 'k-means clustering', 'Hierarchical clustering', 'Random Forest', 'Gradient Boosting']],
      ['Model evaluation', ['Accuracy, precision and recall', 'F1-score and ROC-AUC', 'Cross-validation']],
      ['Neural networks & deep learning', ['CNN', 'RNN', 'LSTM', 'GRU', 'Transformers']],
      ['Frameworks & image processing', ['TensorFlow', 'PyTorch', 'Keras', 'OpenCV', 'YOLO', 'Faster R-CNN']],
      ['AI tools & emerging technologies', ['Python: NumPy, Pandas, Matplotlib and Scikit-learn', 'Google AI', 'AWS AI', 'Azure AI', 'AutoML', 'Generative AI: text, image and video', 'LLMs', 'AI workflows and agents']]
    ]}
  ]
};

/* RBI Assistant: the official Panel Year 2025 notice specifies test names,
   question counts, marks and durations, but does not publish a topic-wise
   syllabus. These sections are a clearly labelled practical study checklist. */
window.RBI_ASSISTANT = {
  prelim: [
    { id:'rbi-p1-english', title:'English Language', groups:[
      ['Reading comprehension',['Identify the main idea','Find stated details','Answer inference questions','Understand vocabulary in context','Identify the author’s tone and purpose']],
      ['Grammar & sentence correction',['Subject–verb agreement','Verb forms and tense consistency','Articles and determiners','Prepositions and conjunctions','Pronouns and modifiers','Find and correct sentence errors','Sentence improvement','Active and passive voice']],
      ['Cloze & fillers',['Complete a passage using context','Single and double fillers','Choose words by meaning and grammar']],
      ['Sentence arrangement',['Arrange jumbled sentences','Complete a sentence logically','Choose connectors and transition words']],
      ['Vocabulary & usage',['Synonyms and antonyms','One-word substitution','Word usage in context','Phrasal verbs and idioms','Phrase replacement','Spelling and commonly confused words']]
    ]},
    { id:'rbi-p1-numerical', title:'Numerical Ability (Quantitative Aptitude)', groups:[
      ['Number operations',['Simplification and approximation','Number series','Basic fractions, decimals and percentages','HCF and LCM']],
      ['Core arithmetic',['Ratio and proportion','Averages','Profit, loss and discount','Simple and compound interest','Partnership','Mixtures and alligation','Problems on ages']],
      ['Work & movement',['Time and work','Pipes and cisterns','Speed, time and distance','Trains','Boats and streams']],
      ['Data interpretation',['Tables','Bar graphs','Line graphs','Pie charts','Mixed and caselet data interpretation']],
      ['Algebra, geometry & trigonometry',['Algebraic expressions and identities','Linear and quadratic equations','Angles, triangles and circles','Basic geometry and mensuration','Trigonometric ratios and identities','Heights and distances']],
      ['Counting & sufficiency',['Data sufficiency','Permutation and combination basics','Probability basics']]
    ]},
    { id:'rbi-p1-reasoning', title:'Reasoning Ability', groups:[
      ['Puzzles & arrangements',['Linear seating arrangements','Circular seating arrangements','Square and rectangular arrangements','Floor and building puzzles','Box and stack puzzles','Scheduling by day, month or time','Comparison and ordering puzzles']],
      ['Logical relations',['Syllogisms','Inequalities','Blood relations','Direction and distance','Order and ranking']],
      ['Words, letters & numbers',['Coding and decoding','Alphanumeric series','Alphabet and word tests','Number and letter series','Analogy and classification','Odd one out']],
      ['Logical problem solving',['Input–output patterns','Statement-based questions','Statement and conclusion','Statement and assumption','Data sufficiency','Miscellaneous logical reasoning']]
    ]}
  ],
  mains: [
    { id:'rbi-p2-reasoning', title:'Test of Reasoning', groups:[
      ['Reasoning Ability', ['Puzzles', 'Seating arrangement', 'Syllogism', 'Blood relations', 'Coding–decoding', 'Inequalities', 'Direction sense', 'Order and ranking', 'Statement–assumptions', 'Statement–conclusions', 'Analogy', 'Number series']]
    ]},
    { id:'rbi-p2-english', title:'Test of English Language', groups:[
      ['English Language', ['Reading comprehension', 'Cloze test', 'Error detection', 'Sentence improvement', 'Sentence rearrangement', 'Para jumbles', 'Fillers', 'One-word substitution', 'Synonyms and antonyms', 'Vocabulary', 'Active and passive voice']]
    ]},
    { id:'rbi-p2-numerical', title:'Test of Numerical Ability (Quantitative Aptitude)', groups:[
      ['Quantitative Aptitude', ['Simplification', 'Number series', 'Data interpretation', 'Percentage', 'Ratio and proportion', 'Profit and loss', 'Time and work', 'Time, speed and distance', 'Simple and compound interest', 'Algebra', 'Geometry and mensuration', 'Permutation and combination', 'Probability']]
    ]},
    { id:'rbi-p2-awareness', title:'Test of General Awareness', groups:[
      ['General Awareness', ['Current affairs: national and international', 'Banking awareness', 'RBI policies and schemes', 'Financial awareness', 'Static general knowledge', 'Government schemes', 'Important days', 'Indian economy', 'Books and authors', 'Awards and honours']]
    ]},
    { id:'rbi-p2-computer', title:'Test of Computer Knowledge', groups:[
      ['Computer Knowledge', ['Computer fundamentals', 'Hardware and software', 'Operating systems', 'MS Office: Word, Excel and PowerPoint', 'Internet and web browsing', 'Computer networks', 'Cyber security', 'Viruses and malware', 'Shortcuts', 'Important computer terms']]
    ]}
  ],
  pattern: {
    prelim:[['English Language',30,30,20],['Numerical Ability',35,35,20],['Reasoning Ability',35,35,20]],
    mains:[['Test of Reasoning',40,40,30],['Test of English Language',40,40,30],['Test of Numerical Ability',40,40,30],['Test of General Awareness',40,40,25],['Test of Computer Knowledge',40,40,20]]
  }
};

/* Pattern source: RBI Services Board Adv. No. RBISB/DA/03/2026-27, Appendix II.
   Chapter-topic guide: user-supplied RBI-Grade-A-Syllabus-exam.pdf (Adda247).
   Treat chapter lists as preparation guidance, not official RBI topic-by-topic weightage. */
window.RBI_GRADE_A = {
  cbt: [
    { id:'gradea-reasoning', title:'Reasoning', meta:'PAPER I · OBJECTIVE · 50 QUESTIONS · 50 MARKS · 45 MINUTES', groups:[
      ['Puzzles and seating arrangement', ['Linear seating', 'Circular seating', 'Square or rectangular seating', 'Parallel seating', 'Facing north or south', 'Facing centre or outside', 'Floor-based puzzles', 'Box-based puzzles', 'Month/date puzzles', 'Day-based puzzles', 'Scheduling puzzles', 'Distribution puzzles', 'Selection puzzles', 'Comparison puzzles', 'Age-based puzzles', 'Ranking-based puzzles', 'Blood relation puzzles', 'Multiple-variable puzzles']],
      ['Logical reasoning', ['Syllogism', 'Inequality', 'Coding-decoding', 'Direction sense', 'Blood relations', 'Ranking and order', 'Alphanumeric series', 'Number and letter series', 'Input-output']],
      ['Critical reasoning', ['Statement and assumption', 'Statement and conclusion', 'Statement and argument', 'Cause and effect', 'Course of action', 'Strengthening or weakening arguments', 'Inference', 'Decision making']],
      ['Miscellaneous reasoning', ['Data sufficiency', 'Coded inequalities', 'Coded blood relations', 'Logical sequence', 'Mathematical operations', 'Analogy', 'Classification']]
    ]},
    { id:'gradea-quant', title:'Quantitative Aptitude including Data Analysis & Interpretation', meta:'PAPER I · OBJECTIVE · 50 QUESTIONS · 50 MARKS · 45 MINUTES', groups:[
      ['Number system', ['Natural numbers', 'Whole numbers', 'Integers', 'Rational and irrational numbers', 'Divisibility rules', 'Factors and multiples', 'HCF and LCM', 'Remainders', 'Unit digit', 'Last two or three digits', 'Number series', 'Simplification', 'Approximation']],
      ['Arithmetic', ['Basic percentage', 'Percentage increase and decrease', 'Successive percentage change', 'Population-based problems', 'Expenditure and income', 'Basic ratio', 'Compound ratio', 'Direct proportion', 'Inverse proportion', 'Partnership', 'Simple average', 'Weighted average', 'Average age', 'Average speed', 'Cost price', 'Selling price', 'Marked price', 'Discount', 'Successive discounts', 'Profit/loss percentage', 'Simple interest', 'Compound interest', 'Difference between SI and CI', 'Installments', 'Effective rate', 'Work efficiency', 'Work and wages', 'Pipes and cisterns', 'Combined work', 'Basic speed-distance-time', 'Relative speed', 'Trains', 'Boats and streams', 'Races', 'Basic mixtures', 'Replacement', 'Alligation']],
      ['Data interpretation', ['Tabular DI', 'Bar graph', 'Line graph', 'Pie chart', 'Caselet DI', 'Missing DI', 'Data comparison', 'Percentage-based DI', 'Ratio-based DI', 'Average-based DI']],
      ['Geometry and mensuration', ['Lines and angles', 'Triangles', 'Quadrilaterals', 'Circles', 'Area', 'Perimeter', 'Volume', 'Surface area']],
      ['Permutation and combination', ['Basic counting', 'Arrangement', 'Selection']],
      ['Probability', ['Basic probability', 'Conditional probability', 'Probability using permutation and combination']],
      ['Data sufficiency', ['Arithmetic-based', 'Algebra-based', 'Quantity comparison']],
      ['Timed practice cycle', ['Complete a 50-question mixed Quantitative Aptitude practice set', 'Attempt a timed 45-minute section', 'Review calculations, errors and weak areas']]
    ]},
    { id:'gradea-english', title:'English Language', meta:'PAPER I · OBJECTIVE · 20 QUESTIONS · 20 MARKS · 15 MINUTES', groups:[
      ['Reading comprehension', ['Factual passages', 'Analytical passages', 'Economic/business passages', 'Social issues passages', 'Current affairs-based passages', 'Inference-based questions', 'Main idea', 'Tone', 'Vocabulary in context', 'Statement-based questions']],
      ['Grammar', ['Subject-verb agreement', 'Tenses', 'Articles', 'Prepositions', 'Conjunctions', 'Pronouns', 'Adjectives', 'Adverbs', 'Modals', 'Conditional sentences', 'Active/passive voice', 'Direct/indirect speech', 'Parallelism', 'Sentence structure']],
      ['Error detection', ['Grammatical errors', 'Usage errors', 'Subject-verb agreement', 'Tense errors', 'Preposition errors', 'Article errors']],
      ['Vocabulary', ['Synonyms', 'Antonyms', 'One-word substitution', 'Idioms and phrases', 'Contextual vocabulary', 'Phrasal verbs']],
      ['Sentence-based questions', ['Sentence rearrangement', 'Para jumbles', 'Sentence completion', 'Fill in the blanks', 'Cloze test', 'Sentence improvement']],
      ['Timed practice', ['Complete a timed 20-question, 15-minute section', 'Review incorrect answers and record recurring errors']]
    ]},
    { id:'gradea-awareness', title:'General Awareness', meta:'PAPER I · OBJECTIVE · 50 QUESTIONS · 50 MARKS · 30 MINUTES', groups:[
      ['Banking and economy', ['Banking system, bank types, banking terms and reforms', 'NPAs and Basel norms', 'RBI functions, MPC and monetary policy tools', 'Policy rates, liquidity management and RBI regulations', 'Financial markets and institutions', 'Bonds, equity, mutual funds, ETFs and derivatives', 'GDP, inflation, fiscal policy and unemployment', 'Balance of Payments, exchange rates and economic indicators']],
      ['Government, reports and institutions', ['Central government schemes: objectives, beneficiaries, ministries, funding and updates', 'Union Budget, allocations and fiscal indicators', 'Economic Survey findings', 'Major reports and indices from RBI, IMF, World Bank, UN and NITI Aayog', 'International organisations: IMF, World Bank, WTO, UN, WHO, ADB, AIIB, BIS and OECD', 'Static banking and financial GK: headquarters, regulators, institutions, terminology and committees']],
      ['Current affairs and general awareness', ['National current affairs: initiatives, appointments, awards, events, committees and bills/Acts', 'International current affairs: summits, agreements, organisations, appointments and global events', 'Agriculture and rural development: schemes, MSP, crops, irrigation, rural credit and NABARD', 'Science and technology: space, AI, biotechnology, defence and digital technology', 'Environment and ecology: climate change, COP, biodiversity, conventions and renewable energy', 'Defence and security: exercises, acquisitions, missiles and organisations', 'Awards and honours', 'Appointments', 'Sports: tournaments, winners, venues and records', 'Books and authors', 'Important days and themes', 'Places in news', 'Miscellaneous current affairs: obituaries, GI tags, rankings, summits, personalities and firsts']],
      ['Timed practice', ['Complete a 50-question General Awareness practice set', 'Attempt a timed 30-minute section', 'Review missed questions and revisit weak areas']]
    ]},
    { id:'gradea-essay-1', title:'Short Essay 1', meta:'PAPER II · DESCRIPTIVE · 10 MARKS', groups:[
      ['Writing practice', ['Draft one short essay', 'Type the essay using a keyboard', 'Review structure, clarity and language']]
    ]},
    { id:'gradea-essay-2', title:'Short Essay 2', meta:'PAPER II · DESCRIPTIVE · 10 MARKS', groups:[
      ['Writing practice', ['Draft a second short essay', 'Type the essay using a keyboard', 'Review structure, clarity and language']]
    ]},
    { id:'gradea-precis', title:'Precis Writing', meta:'PAPER II · DESCRIPTIVE · 10 MARKS', groups:[
      ['Writing practice', ['Write a précis from a passage', 'Type the précis using a keyboard', 'Check that the central meaning is retained and wording is concise']]
    ]},
    { id:'gradea-group', title:'Group Activities', meta:'PERSONAL INTERACTION · 20 MARKS · TWO ACTIVITIES OF 10 MARKS EACH', groups:[
      ['Formats named in the notice', ['Practice a structured group discussion on a current banking, economy or policy topic', 'Practice a group activity based on a case study', 'Complete two practice activities in one sitting']]
    ]},
    { id:'gradea-interview', title:'Interview', meta:'PERSONAL INTERACTION · 20 MARKS', groups:[
      ['Interview practice', ['Prepare and deliver a mock interview', 'Practice concise, structured answers aloud', 'Review the mock and note improvements for the next round']]
    ]}
  ],
  pattern: [
    ['Paper I · Reasoning',50,50,45],
    ['Paper I · Quantitative Aptitude including Data Analysis & Interpretation',50,50,45],
    ['Paper I · English Language',20,20,15],
    ['Paper I · General Awareness',50,50,30],
    ['Paper II · English Language (descriptive)',3,30,45]
  ]
};
/* Source: user-supplied BHEL ET Exam Syllabus and BHEL Exam Pattern_2026 PDFs. */
window.BHEL_SYLLABUS = {
  common: [
    { id:'bhel-reasoning', title:'Test of Reasoning', meta:'COMMON SECTION · 50 QUESTIONS', groups:[
      ['Reasoning topics (question counts as listed)', ['Venn Diagrams · 10 questions','Similar Pairs / Analogies · 10 questions','Data Interpretation · 10 questions','Passage: True/False statements / analogies · 5 questions','Logical Reasoning · 5 questions','Basic Maths / Aptitude · 5 questions','Integers / Percentages / Prime Numbers etc. · 5 questions']]
    ]},
    { id:'bhel-gk', title:'General Knowledge', meta:'COMMON SECTION · 20 QUESTIONS', groups:[
      ['Syllabus wording', ['Current trends','History','Geography','Political topics','Sports']]
    ]},
    { id:'bhel-english', title:'General English', meta:'COMMON SECTION · 50 QUESTIONS', groups:[
      ['English topics (question counts as listed)', ['Closest meaning words / synonyms / antonyms · 10 questions','Reading comprehension / small passages · 10 questions','Sentence rearrangement · 10 questions','Sentence completion / preposition use · 10 questions','Misspelling / wrong usage of a word · 10 questions']]
    ]}
  ],
  discipline: [
    { id:'bhel-cse-programming', title:'Introduction to Computer Programming', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Programming foundations', ['Machine representation','Primitive types','Arrays and records','Objects and expressions','Control statements and iteration','Procedures and functions','Basic input/output','Recursion and pointers','Data and control abstractions','Higher-order functions','State and assignment','Classes and objects','Encapsulation and inheritance','Inductive reasoning of functional programs','Loop invariants','Abstraction and its impact on efficiency']],
      ['Programming languages & paradigms', ['Programming abstractions for control and data','Classification of programming languages','Types and values','Primitive, composite and recursive types','Subtyping and presumption rules','Forms of polymorphism','Static vs. dynamic typing','Type-safety and type checking','Lambda calculus','Foundations of imperative, object-oriented, applicative and declarative programming languages','Programming environments and virtual machines']]
    ]},
    { id:'bhel-cse-dsa', title:'Data Structures and Algorithms', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Data structures', ['Arrays and lists','Stacks and queues','Trees and heaps','Hash tables','Balanced trees','Tries','Graphs']],
      ['Algorithms & complexity', ['Sorting and searching','Order statistics','Depth-first and breadth-first search','Shortest paths and minimum spanning tree','Dynamic programming','Amortization','Randomization','Problem classes P, NP and PSPACE','Reducibility','NP-hard and NP-complete problems']]
    ]},
    { id:'bhel-cse-architecture', title:'Computer Architecture', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Processor & organization', ['Assembly-level organization','Instruction formats','Addressing mechanisms','8085 and/or x86 architecture and programming','Microprogramming','Arithmetic and Logic Unit']],
      ['Memory & I/O', ['Memory hierarchy','Main memories and cache','Virtual memory','Pipeline processing','Interfacing and communication: I/O, interrupts and buses','Multiprocessor and alternative architectures','Contemporary architectures']]
    ]},
    { id:'bhel-cse-os', title:'Operating Systems', meta:'CSE & IT · DISCIPLINE', groups:[
      ['OS concepts', ['Multiprogramming','Time sharing','Real-time operating systems','Distributed operating systems','Concurrency and parallelism','Processes and threads','Process synchronization','Process deadlocks','Memory management','Memory fragmentation','Virtual memory using paging','Segmentation','File systems']]
    ]},
    { id:'bhel-cse-database', title:'Database and Information Systems', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Models & query languages', ['Data models','ER model and ER diagrams','UML class diagrams','Relational model','Relational algebra and calculus','SQL','XML and XQuery','Data warehousing and data mining','Information retrieval']],
      ['Design, storage & transactions', ['Integrity and security','Database design and normalization','Storage structures','Indexing and hashing techniques','Query processing and optimization','Transactions and concurrency control','Recovery','Architecture of a typical DBMS','Advanced storage devices including RAID','Advanced index structures','Buffer management','Implementation of basic and extended relational algebra operations']]
    ]},
    { id:'bhel-cse-ai', title:'Artificial Intelligence & Machine Learning', meta:'CSE & IT · DISCIPLINE', groups:[
      ['AI & problem solving', ['Problem representation paradigms and state space','Satisfiability vs. optimality','Pattern classification problems','Search: problem size, complexity, approximation and search','Depth-first, breadth-first and best-first search','Knowledge-based problem solving','Artificial neural networks','First-order and non-monotonic logic','Rule-based, frame-based and semantic-network approaches','Learning theory and learning approaches','Uncertainty: Bayesian theory, belief functions, certainty factors and fuzzy sets','AI languages, systems and special-purpose architectures']],
      ['Learning methods & applications', ['Supervised and unsupervised learning','Learning from analogy','Explanation-based learning','Structure learning','Reinforcement learning','Decision tree learning','Decision list learning','Identification in the limit','Oracle-based learning','Probably Approximately Correct (PAC) model','Boosting','Bayesian learning','Entropy Markov Models (MEMM) and discriminative models','Optimization-based methods: neural nets, support vector machines and genetic algorithms','Applications: text learning, speech processing, data mining and bioinformatics']]
    ]},
    { id:'bhel-cse-networks', title:'Computer Networks', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Protocols & performance', ['Networking protocols at all layers','Transmission media','Data-link protocols','Media access control','Routing and congestion control','Admission control','Traffic shaping and policing','Internet Protocol (IP)','Transport layer protocols (TCP)','Performance analysis of networks']]
    ]},
    { id:'bhel-cse-software', title:'Software Engineering', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Development lifecycle & management', ['Software development orientation, practices, processes and architecture','Software development life cycle','Software project management','Estimation techniques','Quality management systems','Configuration management','Software requirements phase','Process modelling and data modelling','Time-frame modelling']],
      ['Design, construction & quality', ['Software design phase','User interface design','Computer-aided software engineering','Software construction phase','Quality control: reviews and testing']]
    ]},
    { id:'bhel-cse-security', title:'Cryptography and Network Security', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Security foundations & symmetric cryptography', ['Threats, vulnerabilities and attacks','Authentication, confidentiality, integrity and non-repudiation in data communication','Stream ciphers (e.g. RC4)','Block ciphers (DES, AES)','Modes of operation']],
      ['Public-key cryptography & integrity', ['RSA and elliptic-curve cryptosystems over prime and binary fields','Linear and differential cryptanalysis','Side-channel attacks','Discrete logarithm problem','Diffie–Hellman key exchange','Factorization and discrete-log attacks (e.g. Pollard-rho)','Properties, applications and attacks on cryptographic hashes','Message Authentication Code (MAC)','Digital signatures','Key management','Digital certificates and Public Key Infrastructure (PKI)']]
    ]},
    { id:'bhel-cse-graphics', title:'Computer Graphics', meta:'CSE & IT · DISCIPLINE', groups:[
      ['Viewing, rasterization & modelling', ['Plane projections','Vanishing points','Specification of a 3D view','Image and object precision','Z-buffer algorithms','Area-based algorithms','Scan conversion, filling and clipping','Modelling and formulation of optimization problems','Linear costs and convex domains']]
    ]}
  ],
  pattern: [['Subject / Discipline',120,120,150],['Test of Reasoning',50,50,150],['General Knowledge',20,20,150],['General English',50,50,150]]
};
