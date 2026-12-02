export const exams = [
  {
    id: 'js-fundamentals',
    title: 'JavaScript Fundamentals',
    subject: 'Programming',
    theme: 'indigo',
    difficulty: 'Medium',
    description: 'Core JavaScript concepts — types, operators, arrays and built-ins. Great warm-up for interviews.',
    durationMinutes: 10,
    passMark: 60,
    questions: [
      {
        text: 'Which keyword declares a block-scoped variable that can be reassigned?',
        options: ['var', 'let', 'function', 'static'],
        answer: 1,
        explanation: 'let declares a block-scoped binding that can be reassigned. var is function-scoped, and const cannot be reassigned.'
      },
      {
        text: 'What does typeof null return?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        answer: 2,
        explanation: 'A long-standing quirk of JavaScript: typeof null evaluates to "object". It has been kept this way for backwards compatibility.'
      },
      {
        text: 'Which method adds a new element to the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        answer: 0,
        explanation: 'push() appends to the end of an array; pop() removes from the end; shift()/unshift() work at the beginning.'
      },
      {
        text: 'What is the result of 2 + \'2\' in JavaScript?',
        options: ['4', '"22"', 'TypeError', 'NaN'],
        answer: 1,
        explanation: 'The + operator prefers string concatenation when either operand is a string, so the number 2 is coerced to "2" and joined: "22".'
      },
      {
        text: 'Which of the following is NOT a built-in JavaScript data type?',
        options: ['string', 'number', 'float', 'boolean'],
        answer: 2,
        explanation: 'JavaScript has no separate float type — all numbers are 64-bit floating point values of the single "number" type.'
      },
      {
        text: 'What does Array.prototype.map() return?',
        options: ['The original array, mutated', 'A new array of transformed values', 'The first matching element', 'undefined'],
        answer: 1,
        explanation: 'map() calls the callback for every element and returns a new array of the same length with the transformed values.'
      },
      {
        text: 'Which operator compares two values after converting them to a common type?',
        options: ['===', '==', '=>', '&&'],
        answer: 1,
        explanation: '== (loose equality) applies type coercion before comparing. === (strict equality) checks type and value with no coercion.'
      },
      {
        text: 'What is the output of console.log(\'5\' * 2)?',
        options: ['"55"', '10', 'NaN', 'TypeError'],
        answer: 1,
        explanation: 'The * operator coerces its operands to numbers, so "5" becomes 5 and the result is 10.'
      },
      {
        text: 'Which statement creates a binding that cannot be reassigned?',
        options: ['let x = 1', 'const x = 1', 'var x = 1', 'x == 1'],
        answer: 1,
        explanation: 'const creates a constant binding. Note: the binding cannot be reassigned, but object contents can still be mutated.'
      },
      {
        text: 'Which function converts a JSON string into a JavaScript object?',
        options: ['JSON.stringify()', 'JSON.parse()', 'JSON.toObject()', 'Object.fromJSON()'],
        answer: 1,
        explanation: 'JSON.parse() deserializes a JSON string into a JS value; JSON.stringify() does the opposite.'
      }
    ]
  },
  {
    id: 'general-knowledge',
    title: 'General Knowledge',
    subject: 'General',
    theme: 'sky',
    difficulty: 'Easy',
    description: 'A quick world-quiz on geography, history and everyday facts. Perfect for a five-minute brain stretch.',
    durationMinutes: 8,
    passMark: 50,
    questions: [
      {
        text: 'What is the capital of Japan?',
        options: ['Osaka', 'Kyoto', 'Tokyo', 'Nagoya'],
        answer: 2,
        explanation: 'Tokyo has been Japan\'s capital since 1868 and is the world\'s most populous metropolitan area.'
      },
      {
        text: 'Which is the largest ocean on Earth?',
        options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
        answer: 3,
        explanation: 'The Pacific Ocean covers about one-third of the Earth\'s surface — larger than all land combined.'
      },
      {
        text: 'Who painted the Mona Lisa?',
        options: ['Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Vincent van Gogh'],
        answer: 0,
        explanation: 'Leonardo da Vinci painted the Mona Lisa around 1503–1519; it now hangs in the Louvre in Paris.'
      },
      {
        text: 'How many continents are there on Earth?',
        options: ['5', '6', '7', '8'],
        answer: 2,
        explanation: 'The seven continents: Africa, Antarctica, Asia, Europe, North America, Australia (Oceania) and South America.'
      },
      {
        text: 'Which river is traditionally considered the longest in the world?',
        options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
        answer: 1,
        explanation: 'The Nile (~6,650 km) is traditionally listed as the longest river, though some studies argue the Amazon is longer.'
      },
      {
        text: 'Which country has the largest population as of 2024?',
        options: ['China', 'India', 'United States', 'Indonesia'],
        answer: 1,
        explanation: 'India surpassed China in 2023 to become the world\'s most populous country, with over 1.4 billion people.'
      },
      {
        text: 'What is the official currency of the United Kingdom?',
        options: ['Euro', 'Pound Sterling', 'Dollar', 'Franc'],
        answer: 1,
        explanation: 'The Pound Sterling (GBP) is the world\'s oldest currency still in continuous use.'
      },
      {
        text: 'Mount Everest is part of which mountain range?',
        options: ['Andes', 'Alps', 'Rockies', 'Himalayas'],
        answer: 3,
        explanation: 'Everest sits on the border of Nepal and China in the Himalayas, standing about 8,849 m tall.'
      },
      {
        text: 'Which planet is known as the "Red Planet"?',
        options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
        answer: 1,
        explanation: 'Mars appears red because iron minerals in its soil oxidize — essentially rust.'
      },
      {
        text: 'How many minutes are there in a full day?',
        options: ['1200', '1440', '1800', '2400'],
        answer: 1,
        explanation: '24 hours × 60 minutes = 1,440 minutes.'
      }
    ]
  },
  {
    id: 'math-basics',
    title: 'Mathematics Basics',
    subject: 'Mathematics',
    theme: 'amber',
    difficulty: 'Easy',
    description: 'Arithmetic, algebra and geometry fundamentals — quick mental-math practice with instant scoring.',
    durationMinutes: 10,
    passMark: 50,
    questions: [
      {
        text: 'What is 12 × 8?',
        options: ['86', '92', '96', '108'],
        answer: 2,
        explanation: '12 × 8 = 96. A handy trick: 12 × 8 = (10 × 8) + (2 × 8) = 80 + 16.'
      },
      {
        text: 'What is the value of π rounded to two decimal places?',
        options: ['3.12', '3.14', '3.16', '3.18'],
        answer: 1,
        explanation: 'π ≈ 3.14159…, so rounded to two decimals it is 3.14.'
      },
      {
        text: 'What is the square root of 144?',
        options: ['11', '12', '13', '14'],
        answer: 1,
        explanation: '12 × 12 = 144, so √144 = 12.'
      },
      {
        text: 'What is 25% of 200?',
        options: ['40', '50', '60', '75'],
        answer: 1,
        explanation: '25% is one quarter, and 200 ÷ 4 = 50.'
      },
      {
        text: 'If x + 7 = 15, what is x?',
        options: ['6', '7', '8', '9'],
        answer: 2,
        explanation: 'Subtract 7 from both sides: x = 15 − 7 = 8.'
      },
      {
        text: 'Which of these numbers is prime?',
        options: ['9', '21', '23', '27'],
        answer: 2,
        explanation: '23 has exactly two factors: 1 and 23. The others are divisible by 3.'
      },
      {
        text: 'What is the area of a square with a side length of 6?',
        options: ['24', '30', '36', '42'],
        answer: 2,
        explanation: 'Area of a square = side² = 6² = 36.'
      },
      {
        text: 'What is 3 to the power of 4 (3⁴)?',
        options: ['64', '81', '243', '12'],
        answer: 1,
        explanation: '3⁴ = 3 × 3 × 3 × 3 = 81.'
      },
      {
        text: 'What is 45 ÷ 9?',
        options: ['4', '5', '6', '9'],
        answer: 1,
        explanation: '9 × 5 = 45, so 45 ÷ 9 = 5.'
      },
      {
        text: 'The interior angles of a triangle always add up to how many degrees?',
        options: ['90°', '180°', '270°', '360°'],
        answer: 1,
        explanation: 'In Euclidean geometry the three interior angles of any triangle sum to exactly 180°.'
      }
    ]
  },
  {
    id: 'science-nature',
    title: 'Science & Nature',
    subject: 'Science',
    theme: 'emerald',
    difficulty: 'Medium',
    description: 'Physics, biology and chemistry basics — from the powerhouse of the cell to the speed of light.',
    durationMinutes: 8,
    passMark: 50,
    questions: [
      {
        text: 'What is the chemical formula for water?',
        options: ['CO₂', 'H₂O', 'O₂', 'NaCl'],
        answer: 1,
        explanation: 'A water molecule contains two hydrogen atoms bonded to one oxygen atom: H₂O.'
      },
      {
        text: 'Which gas do plants absorb from the atmosphere for photosynthesis?',
        options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
        answer: 2,
        explanation: 'Plants take in CO₂ and, using sunlight and water, produce glucose and release oxygen.'
      },
      {
        text: 'Approximately what is the speed of light in a vacuum?',
        options: ['300 km/s', '3,000 km/s', '30,000 km/s', '300,000 km/s'],
        answer: 3,
        explanation: 'Light travels at about 299,792 km/s — commonly rounded to 300,000 km/s.'
      },
      {
        text: 'Which organ pumps blood around the human body?',
        options: ['Lungs', 'Liver', 'Heart', 'Kidneys'],
        answer: 2,
        explanation: 'The heart beats roughly 100,000 times a day, pumping about 7,500 litres of blood daily.'
      },
      {
        text: 'Which organelle is known as the "powerhouse of the cell"?',
        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi apparatus'],
        answer: 1,
        explanation: 'Mitochondria generate most of the cell\'s supply of ATP, its main energy currency.'
      },
      {
        text: 'What is the largest planet in our solar system?',
        options: ['Saturn', 'Jupiter', 'Neptune', 'Earth'],
        answer: 1,
        explanation: 'Jupiter is more than twice as massive as all the other planets combined.'
      },
      {
        text: 'At what temperature (°C) does water boil at sea level?',
        options: ['90', '100', '110', '120'],
        answer: 1,
        explanation: 'At standard atmospheric pressure water boils at 100 °C (212 °F); the point drops at higher altitude.'
      },
      {
        text: 'Which scientist is best known for the theory of general relativity?',
        options: ['Isaac Newton', 'Marie Curie', 'Albert Einstein', 'Niels Bohr'],
        answer: 2,
        explanation: 'Einstein published special relativity in 1905 and general relativity in 1915.'
      },
      {
        text: 'What does DNA stand for?',
        options: ['Deoxyribonucleic acid', 'Dinucleic acid', 'Diribonucleic acid', 'Deoxyribose nucleus acid'],
        answer: 0,
        explanation: 'DNA (deoxyribonucleic acid) carries the genetic instructions of all known living organisms.'
      },
      {
        text: 'How many bones are in the adult human body?',
        options: ['186', '206', '226', '256'],
        answer: 1,
        explanation: 'Adults have 206 bones; babies are born with about 270, which fuse as they grow.'
      }
    ]
  }
]

export function getExamById(id) {
  return exams.find(e => e.id === id) || null
}
