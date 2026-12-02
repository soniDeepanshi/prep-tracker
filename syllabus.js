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
      ['Puzzles & arrangements',['Linear and parallel seating','Circular and polygonal seating','Floor, flat and building puzzles','Box and order puzzles','Scheduling and comparison puzzles']],
      ['Logical relations',['Syllogisms','Inequalities','Blood relations','Direction and distance','Order and ranking']],
      ['Words, letters & numbers',['Coding and decoding','Alphanumeric series','Input–output','Alphabet and word tests','Analogy and classification','Odd one out']],
      ['Critical reasoning',['Statement-based questions','Statement and conclusion','Statement and assumption','Cause and effect','Course of action','Data sufficiency']]
    ]},
    { id:'rbi-p2-english', title:'Test of English Language', groups:[
      ['Reading comprehension',['Central idea and supporting details','Inference and implied meaning','Vocabulary in context','Tone, purpose and structure']],
      ['Grammar & editing',['Error spotting','Sentence correction and improvement','Subject–verb agreement','Tense, articles and prepositions','Pronouns, modifiers and conjunctions']],
      ['Cloze & completion',['Cloze passages','Single and double fillers','Sentence completion']],
      ['Arrangement & usage',['Para jumbles','Sentence rearrangement','Phrase replacement','Word usage and swaps','One-word substitution','Active and passive voice','Idioms, phrasal verbs and vocabulary']]
    ]},
    { id:'rbi-p2-numerical', title:'Test of Numerical Ability (Quantitative Aptitude)', groups:[
      ['Data interpretation',['Table, bar, line and pie-chart sets','Mixed and caselet sets','Missing and comparison data']],
      ['Arithmetic',['Percentage, ratio and proportion','Averages and weighted averages','Profit, loss and discount','Simple and compound interest','Time and work; pipes and cisterns','Speed, distance, trains, boats and streams','Partnership, mixtures and ages','Mensuration']],
      ['Algebra, geometry & trigonometry',['Algebraic expressions and equations','Angles, triangles and circles','Basic geometry and mensuration','Trigonometric ratios and identities','Heights and distances']],
      ['Number series & counting',['Number series','Data sufficiency','Permutation and combination','Probability']]
    ]},
    { id:'rbi-p2-awareness', title:'Test of General Awareness', groups:[
      ['Banking & financial awareness',['RBI structure, functions and key roles','Monetary policy and policy rates','Banking terms and types of banks','Financial institutions and regulators','Digital payments: UPI, NEFT, RTGS and IMPS','Financial inclusion and banking services']],
      ['Economy & public programmes',['Indian economy: key concepts and indicators','Budget and major economic developments','Government programmes and schemes','Reports, indices and surveys']],
      ['Current events',['National events and appointments','International events and organisations','Business, economy and finance updates','Science, technology and environment updates','Sports, awards, books and obituaries']],
      ['Static general knowledge',['Important days and themes','Headquarters and currencies','National parks, dams and major projects','Places and institutions in the news']],
      ['Banking rules & laws',['Important banking acts and laws','Purpose and key provisions of banking regulations']]
    ]},
    { id:'rbi-p2-computer', title:'Test of Computer Knowledge', groups:[
      ['Computer fundamentals',['History and generations of computers','Computer fundamentals and terminology','Hardware and software basics','CPU, memory and storage','Input devices and output devices','Number systems and data units']],
      ['Software & office tools',['System and application software','Operating-system basics','Word-processing fundamentals','Spreadsheet fundamentals','Presentation-software fundamentals','Common keyboard shortcuts and file types']],
      ['Internet & networks',['Internet, intranet and web basics','Browsers, search and email','Network types and basic devices','Common protocols and connectivity']],
      ['Computer languages',['Types and generations of computer languages','Language translators: assembler, compiler and interpreter']],
      ['Data & security',['Database and DBMS basics','Cybersecurity threats and safe practices','Viruses and other malware','Hacking and unauthorized access','Passwords, authentication and encryption basics','Phishing and online fraud awareness']],
      ['Computer awareness',['Common computer abbreviations and terminology']]
    ]}
  ],
  pattern: {
    prelim:[['English Language',30,30,20],['Numerical Ability',35,35,20],['Reasoning Ability',35,35,20]],
    mains:[['Test of Reasoning',40,40,30],['Test of English Language',40,40,30],['Test of Numerical Ability',40,40,30],['Test of General Awareness',40,40,25],['Test of Computer Knowledge',40,40,20]]
  }
};
