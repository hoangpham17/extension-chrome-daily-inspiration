// ===== INSPIRATIONAL QUOTES COLLECTION =====
// This file contains all the inspirational quotes used in the Daily Inspiration extension

const quotes = [
  // Success & Achievement
  { 
    content: "The best way to get started is to quit talking and begin doing.", 
    author: "Walt Disney",
    category: "Success"
  },
  { 
    content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", 
    author: "Winston Churchill",
    category: "Success"
  },
  { 
    content: "The only way to do great work is to love what you do.", 
    author: "Steve Jobs",
    category: "Success"
  },
  { 
    content: "Innovation distinguishes between a leader and a follower.", 
    author: "Steve Jobs",
    category: "Success"
  },
  { 
    content: "People who are crazy enough to think they can change the world, are the ones who do.", 
    author: "Rob Siltanen",
    category: "Success"
  },

  // Life & Wisdom
  { 
    content: "Don't let yesterday take up too much of today.", 
    author: "Will Rogers",
    category: "Life"
  },
  { 
    content: "Life is what happens to you while you're busy making other plans.", 
    author: "John Lennon",
    category: "Life"
  },
  { 
    content: "The future depends on what you do today.", 
    author: "Mahatma Gandhi",
    category: "Life"
  },
  { 
    content: "Happiness is not something ready-made. It comes from your own actions.", 
    author: "Dalai Lama",
    category: "Life"
  },
  { 
    content: "Do what you can with all you have, wherever you are.", 
    author: "Theodore Roosevelt",
    category: "Life"
  },

  // Perseverance & Resilience
  { 
    content: "It's not whether you get knocked down, it's whether you get up.", 
    author: "Vince Lombardi",
    category: "Perseverance"
  },
  { 
    content: "The way to get started is to quit talking and begin doing.", 
    author: "Walt Disney",
    category: "Perseverance"
  },
  { 
    content: "Fall seven times, stand up eight.", 
    author: "Japanese Proverb",
    category: "Perseverance"
  },
  { 
    content: "The only impossible journey is the one you never begin.", 
    author: "Tony Robbins",
    category: "Perseverance"
  },

  // Motivation & Inspiration
  { 
    content: "Success is walking from failure to failure with no loss of enthusiasm.", 
    author: "Winston Churchill",
    category: "Motivation"
  },
  { 
    content: "Believe you can and you're halfway there.", 
    author: "Theodore Roosevelt",
    category: "Motivation"
  },
  { 
    content: "The future belongs to those who believe in the beauty of their dreams.", 
    author: "Eleanor Roosevelt",
    category: "Motivation"
  },
  { 
    content: "Don't be afraid to give up the good to go for the great.", 
    author: "John D. Rockefeller",
    category: "Motivation"
  },

  // Creativity & Innovation
  { 
    content: "Creativity is intelligence having fun.", 
    author: "Albert Einstein",
    category: "Creativity"
  },
  { 
    content: "The creative adult is the child who survived.", 
    author: "Ursula K. Le Guin",
    category: "Creativity"
  },
  { 
    content: "Innovation is the ability to see change as an opportunity - not a threat.", 
    author: "Steve Jobs",
    category: "Creativity"
  },

  // Time & Productivity
  { 
    content: "Time is what we want most, but what we use worst.", 
    author: "William Penn",
    category: "Time"
  },
  { 
    content: "The key is in not spending time, but in investing it.", 
    author: "Stephen R. Covey",
    category: "Time"
  },
  { 
    content: "Don't watch the clock; do what it does. Keep going.", 
    author: "Sam Levenson",
    category: "Time"
  },

  // Learning & Growth
  { 
    content: "Live as if you were to die tomorrow. Learn as if you were to live forever.", 
    author: "Mahatma Gandhi",
    category: "Learning"
  },
  { 
    content: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.", 
    author: "Dr. Seuss",
    category: "Learning"
  },
  { 
    content: "Education is the most powerful weapon which you can use to change the world.", 
    author: "Nelson Mandela",
    category: "Learning"
  },

  // Leadership & Character
  { 
    content: "Leadership is not about being in charge. It's about taking care of those in your charge.", 
    author: "Simon Sinek",
    category: "Leadership"
  },
  { 
    content: "The greatest leader is not necessarily the one who does the greatest things. He is the one that gets the people to do the greatest things.", 
    author: "Ronald Reagan",
    category: "Leadership"
  },
  { 
    content: "Integrity is doing the right thing, even when no one is watching.", 
    author: "C.S. Lewis",
    category: "Leadership"
  },

  // Happiness & Positivity
  { 
    content: "The purpose of our lives is to be happy.", 
    author: "Dalai Lama",
    category: "Happiness"
  },
  { 
    content: "Positive thinking will let you do everything better than negative thinking will.", 
    author: "Zig Ziglar",
    category: "Happiness"
  },
  { 
    content: "The only way to do great work is to love what you do.", 
    author: "Steve Jobs",
    category: "Happiness"
  },

  // Dreams & Goals
  { 
    content: "Dream big and dare to fail.", 
    author: "Norman Vaughan",
    category: "Dreams"
  },
  { 
    content: "The future belongs to those who believe in the beauty of their dreams.", 
    author: "Eleanor Roosevelt",
    category: "Dreams"
  },
  { 
    content: "A goal without a plan is just a wish.", 
    author: "Antoine de Saint-Exupéry",
    category: "Dreams"
  },

  // Wisdom & Philosophy
  { 
    content: "Life is what happens to you while you're busy making other plans.", 
    author: "John Lennon",
    category: "Wisdom"
  },
  { 
    content: "The only way to do great work is to love what you do.", 
    author: "Steve Jobs",
    category: "Wisdom"
  },
  { 
    content: "Be the change that you wish to see in the world.", 
    author: "Mahatma Gandhi",
    category: "Wisdom"
  },
  { 
    content: "Life is 10% what happens to you and 90% how you react to it.", 
    author: "Charles R. Swindoll",
    category: "Wisdom"
  },
  { 
    content: "Don't count the days, make the days count.", 
    author: "Muhammad Ali",
    category: "Wisdom"
  },

  // Resilience & Overcoming Challenges
  { 
    content: "Failure is simply the opportunity to begin again, this time more intelligently.", 
    author: "Henry Ford",
    category: "Resilience"
  },
  { 
    content: "Life isn't about waiting for the storm to pass, it's about learning to dance in the rain.", 
    author: "Vivian Greene",
    category: "Resilience"
  },
  { 
    content: "The only person you should try to be better than is the person you were yesterday.", 
    author: "Matty Mullins",
    category: "Resilience"
  },
  { 
    content: "You miss 100% of the shots you don't take.", 
    author: "Wayne Gretzky",
    category: "Resilience"
  },

  // Change & Growth
  { 
    content: "Change will not come if we wait for some other person or some other time.", 
    author: "Barack Obama",
    category: "Change"
  },
  { 
    content: "The only impossible journey is the one you never begin.", 
    author: "Tony Robbins",
    category: "Change"
  },
  { 
    content: "Don't be afraid to give up the good to go for the great.", 
    author: "John D. Rockefeller",
    category: "Change"
  },
  { 
    content: "Success is a journey, not a destination.", 
    author: "Ben Sweetland",
    category: "Change"
  },

  // Purpose & Meaning
  { 
    content: "The purpose of our lives is to be happy.", 
    author: "Dalai Lama",
    category: "Purpose"
  },
  { 
    content: "Remember that happiness is a way of travel, not a destination.", 
    author: "Roy M. Goodman",
    category: "Purpose"
  },
  { 
    content: "Life is the art of drawing without an eraser.", 
    author: "John W. Gardner",
    category: "Purpose"
  },
  { 
    content: "Live your life as though no one is watching, and express yourself as though everyone is listening.", 
    author: "Nelson Mandela",
    category: "Purpose"
  },

  // Innovation & Creativity
  { 
    content: "Innovation distinguishes between a leader and a follower.", 
    author: "Steve Jobs",
    category: "Innovation"
  },
  { 
    content: "The way to get started is to quit talking and begin doing.", 
    author: "Walt Disney",
    category: "Innovation"
  },
  { 
    content: "Imagination is more important than knowledge.", 
    author: "Albert Einstein",
    category: "Innovation"
  },
  { 
    content: "The creative adult is the child who survived.", 
    author: "Ursula K. Le Guin",
    category: "Innovation"
  },

  // Leadership & Character
  { 
    content: "Leadership is not about being in charge. It's about taking care of those in your charge.", 
    author: "Simon Sinek",
    category: "Leadership"
  },
  { 
    content: "The greatest leader is not necessarily the one who does the greatest things. He is the one that gets the people to do the greatest things.", 
    author: "Ronald Reagan",
    category: "Leadership"
  },
  { 
    content: "Integrity is doing the right thing, even when no one is watching.", 
    author: "C.S. Lewis",
    category: "Leadership"
  },
  { 
    content: "A leader is one who knows the way, goes the way, and shows the way.", 
    author: "John Maxwell",
    category: "Leadership"
  },

  // Time & Productivity
  { 
    content: "Time is what we want most, but what we use worst.", 
    author: "William Penn",
    category: "Time"
  },
  { 
    content: "The key is in not spending time, but in investing it.", 
    author: "Stephen R. Covey",
    category: "Time"
  },
  { 
    content: "Don't watch the clock; do what it does. Keep going.", 
    author: "Sam Levenson",
    category: "Time"
  },
  { 
    content: "Lost time is never found again.", 
    author: "Benjamin Franklin",
    category: "Time"
  },

  // Learning & Education
  { 
    content: "Live as if you were to die tomorrow. Learn as if you were to live forever.", 
    author: "Mahatma Gandhi",
    category: "Learning"
  },
  { 
    content: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.", 
    author: "Dr. Seuss",
    category: "Learning"
  },
  { 
    content: "Education is the most powerful weapon which you can use to change the world.", 
    author: "Nelson Mandela",
    category: "Learning"
  },
  { 
    content: "An investment in knowledge pays the best interest.", 
    author: "Benjamin Franklin",
    category: "Learning"
  },

  // Compassion & Service
  { 
    content: "Not all of us can do great things. But we can do small things with great love.", 
    author: "Mother Teresa",
    category: "Compassion"
  },
  { 
    content: "Kind words can be short and easy to speak, but their echoes are truly endless.", 
    author: "Mother Teresa",
    category: "Compassion"
  },
  { 
    content: "The best way to find yourself is to lose yourself in the service of others.", 
    author: "Mahatma Gandhi",
    category: "Compassion"
  },
  { 
    content: "No act of kindness, no matter how small, is ever wasted.", 
    author: "Aesop",
    category: "Compassion"
  },

  // Overcoming Adversity
  { 
    content: "The only thing worse than being blind is having sight but no vision.", 
    author: "Helen Keller",
    category: "Adversity"
  },
  { 
    content: "Character cannot be developed in ease and quiet. Only through experience of trial and suffering can the soul be strengthened.", 
    author: "Helen Keller",
    category: "Adversity"
  },
  { 
    content: "Optimism is the faith that leads to achievement. Nothing can be done without hope and confidence.", 
    author: "Helen Keller",
    category: "Adversity"
  },
  { 
    content: "When one door of happiness closes, another opens; but often we look so long at the closed door that we do not see the one which has been opened for us.", 
    author: "Helen Keller",
    category: "Adversity"
  },

  // Humor & Wisdom
  { 
    content: "The secret of getting ahead is getting started.", 
    author: "Mark Twain",
    category: "Humor"
  },
  { 
    content: "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do.", 
    author: "Mark Twain",
    category: "Humor"
  },
  { 
    content: "Kindness is a language which the deaf can hear and the blind can see.", 
    author: "Mark Twain",
    category: "Humor"
  },
  { 
    content: "The two most important days in your life are the day you are born and the day you find out why.", 
    author: "Mark Twain",
    category: "Humor"
  },

  // Creativity & Art
  { 
    content: "Be yourself; everyone else is already taken.", 
    author: "Oscar Wilde",
    category: "Creativity"
  },
  { 
    content: "To live is the rarest thing in the world. Most people just exist.", 
    author: "Oscar Wilde",
    category: "Creativity"
  },
  { 
    content: "Experience is simply the name we give our mistakes.", 
    author: "Oscar Wilde",
    category: "Creativity"
  },
  { 
    content: "The only way to get rid of a temptation is to yield to it.", 
    author: "Oscar Wilde",
    category: "Creativity"
  },

  // Courage & Bravery
  { 
    content: "Courage is not the absence of fear, but action in spite of it.", 
    author: "Mark Twain",
    category: "Courage"
  },
  { 
    content: "You have been assigned this mountain to show others it can be moved.", 
    author: "Mel Robbins",
    category: "Courage"
  },
  { 
    content: "The cave you fear to enter holds the treasure you seek.", 
    author: "Joseph Campbell",
    category: "Courage"
  },
  { 
    content: "Bravery is not the absence of fear but the action in the face of fear.", 
    author: "Megan Rapinoe",
    category: "Courage"
  },

  // Gratitude & Appreciation
  { 
    content: "Gratitude is not only the greatest of virtues but the parent of all others.", 
    author: "Cicero",
    category: "Gratitude"
  },
  { 
    content: "Be thankful for what you have; you'll end up having more.", 
    author: "Oprah Winfrey",
    category: "Gratitude"
  },
  { 
    content: "The unthankful heart discovers no mercies; but the thankful heart will find, in every hour, some heavenly blessings to be grateful for.", 
    author: "Henry Ward Beecher",
    category: "Gratitude"
  },
  { 
    content: "Gratitude unlocks the fullness of life. It turns what we have into enough, and more.", 
    author: "Melody Beattie",
    category: "Gratitude"
  },

  // Persistence & Determination
  { 
    content: "It does not matter how slowly you go as long as you do not stop.", 
    author: "Confucius",
    category: "Persistence"
  },
  { 
    content: "The difference between the impossible and the possible lies in a person's determination.", 
    author: "Tommy Lasorda",
    category: "Persistence"
  },
  { 
    content: "Success is the sum of small efforts repeated day in and day out.", 
    author: "Robert Collier",
    category: "Persistence"
  },
  { 
    content: "Perseverance is not a long race; it is many short races one after the other.", 
    author: "Walter Elliot",
    category: "Persistence"
  },

  // Self-Improvement
  { 
    content: "The only person you are destined to become is the person you decide to be.", 
    author: "Ralph Waldo Emerson",
    category: "Self-Improvement"
  },
  { 
    content: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", 
    author: "Ralph Waldo Emerson",
    category: "Self-Improvement"
  },
  { 
    content: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", 
    author: "Ralph Waldo Emerson",
    category: "Self-Improvement"
  },
  { 
    content: "The mind is everything. What you think you become.", 
    author: "Buddha",
    category: "Self-Improvement"
  },

  // Success & Achievement
  { 
    content: "Success is not the key to happiness. Happiness is the key to success. If you love what you are doing, you will be successful.", 
    author: "Albert Schweitzer",
    category: "Success"
  },
  { 
    content: "The way to get started is to quit talking and begin doing.", 
    author: "Walt Disney",
    category: "Success"
  },
  { 
    content: "Don't be afraid to give up the good to go for the great.", 
    author: "John D. Rockefeller",
    category: "Success"
  },
  { 
    content: "Success is walking from failure to failure with no loss of enthusiasm.", 
    author: "Winston Churchill",
    category: "Success"
  },

  // Peace & Harmony
  { 
    content: "Peace cannot be kept by force; it can only be achieved by understanding.", 
    author: "Albert Einstein",
    category: "Peace"
  },
  { 
    content: "If you want to make peace with your enemy, you have to work with your enemy. Then he becomes your partner.", 
    author: "Nelson Mandela",
    category: "Peace"
  },
  { 
    content: "Peace is not absence of conflict, it is the ability to handle conflict by peaceful means.", 
    author: "Ronald Reagan",
    category: "Peace"
  },
  { 
    content: "The greatest weapon against stress is our ability to choose one thought over another.", 
    author: "William James",
    category: "Peace"
  }
];

// Export quotes for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = quotes;
}
