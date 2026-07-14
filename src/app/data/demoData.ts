export const PARENTS = [
  { id: 1, name: "Sarah Johnson",    email: "sarah.johnson@email.com",    phone: "(214) 555-0142", location: "Plano, TX",     children: 1, bookings: 3,  status: "Active",   joined: "Jan 15, 2024", avatar: "SJ", favoriteCategories: ["STEM & Robotics", "Dance"] },
  { id: 2, name: "Emily Carter",     email: "emily.carter@email.com",     phone: "(972) 555-0289", location: "Frisco, TX",    children: 1, bookings: 1,  status: "Active",   joined: "Feb 10, 2024", avatar: "EC", favoriteCategories: ["Dance", "Music"] },
  { id: 3, name: "Michael Brown",    email: "michael.brown@email.com",    phone: "(469) 555-0371", location: "McKinney, TX",  children: 1, bookings: 1,  status: "Active",   joined: "Mar 5, 2024",  avatar: "MB", favoriteCategories: ["Sports"] },
  { id: 4, name: "Jessica Williams", email: "jessica.williams@email.com", phone: "(214) 555-0498", location: "Allen, TX",     children: 1, bookings: 1,  status: "Active",   joined: "Mar 20, 2024", avatar: "JW", favoriteCategories: ["Arts & Crafts", "Music"] },
  { id: 5, name: "David Miller",     email: "david.miller@email.com",     phone: "(972) 555-0521", location: "Richardson, TX",children: 1, bookings: 1,  status: "Active",   joined: "Apr 8, 2024",  avatar: "DM", favoriteCategories: ["STEM & Robotics", "Coding"] },
];

export const CHILDREN = [
  { id: 1, name: "Emma Johnson",   age: 8,  grade: "Grade 3", parent: "Sarah Johnson",    interests: ["Robotics"],      goals: "Master robotics fundamentals and logical thinking",           creativityScore: 88, confidenceScore: 82, communicationScore: 79, stemScore: 94, overallScore: 86, activities: 3, avatar: "EJ", badges: ["🤖 STEM Explorer", "⭐ Quick Learner"],         goodHabits: ["Asks great questions", "Focused during sessions"],               needsImprovement: ["Peer collaboration", "Presentation skills"] },
  { id: 2, name: "Noah Carter",    age: 6,  grade: "Grade 1", parent: "Emily Carter",     interests: ["Music"],         goals: "Develop musical rhythm and basic instrument skills",           creativityScore: 91, confidenceScore: 76, communicationScore: 85, stemScore: 65, overallScore: 79, activities: 1, avatar: "NC", badges: ["🎵 Music Lover", "✨ Creative Star"],              goodHabits: ["Consistent practice", "Enthusiastic listener"],                 needsImprovement: ["Note reading", "Staying on beat"] },
  { id: 3, name: "Liam Brown",     age: 10, grade: "Grade 5", parent: "Michael Brown",    interests: ["Sports"],        goals: "Build teamwork, endurance and competitive skills",             creativityScore: 72, confidenceScore: 95, communicationScore: 88, stemScore: 70, overallScore: 81, activities: 1, avatar: "LB", badges: ["⚽ Team Player", "💪 Athletic Star"],              goodHabits: ["Strong work ethic", "Leadership in group activities"],          needsImprovement: ["Following coach instructions", "Injury prevention habits"] },
  { id: 4, name: "Olivia Williams",age: 7,  grade: "Grade 2", parent: "Jessica Williams", interests: ["Arts & Crafts"], goals: "Explore creative expression through painting and crafts",       creativityScore: 97, confidenceScore: 80, communicationScore: 82, stemScore: 60, overallScore: 80, activities: 1, avatar: "OW", badges: ["🎨 Creative Genius", "🌟 Art Champion"],            goodHabits: ["Highly imaginative", "Neat and organized with materials"],      needsImprovement: ["Time management", "Finishing projects independently"] },
  { id: 5, name: "Ava Miller",     age: 12, grade: "Grade 7", parent: "David Miller",     interests: ["Coding"],        goals: "Build full Scratch projects and learn programming logic",       creativityScore: 85, confidenceScore: 88, communicationScore: 80, stemScore: 96, overallScore: 87, activities: 1, avatar: "AM", badges: ["💻 Code Champion", "🚀 STEM Leader", "🏆 Top Performer"], goodHabits: ["Self-directed learning", "Debugs independently"],          needsImprovement: ["Code documentation", "Collaboration on group projects"] },
];

export const VENDORS = [
  { id: 1, name: "Dallas STEM Academy",        owner: "Dr. Rachel Kim",   category: "STEM & Robotics", email: "info@dallasstem.com",     phone: "(214) 555-7001", location: "Plano, TX",      rating: 4.9, reviews: 127, status: "Verified",   revenue: "$28,400", activities: 4, bookings: 134, avatar: "DS" },
  { id: 2, name: "Little Champs Sports Club",  owner: "Carlos Mendez",    category: "Sports",          email: "hello@littlechamps.com",  phone: "(972) 555-7002", location: "McKinney, TX",   rating: 4.7, reviews: 89,  status: "Verified",   revenue: "$19,200", activities: 5, bookings: 98,  avatar: "LC" },
  { id: 3, name: "Creative Kids Studio",       owner: "Lisa Brown",       category: "Arts & Crafts",   email: "studio@creativekids.com", phone: "(469) 555-7003", location: "Allen, TX",      rating: 4.8, reviews: 64,  status: "Verified",   revenue: "$14,600", activities: 3, bookings: 72,  avatar: "CK" },
  { id: 4, name: "Bright Minds Tutoring",      owner: "Dr. Angela Wu",    category: "Tutoring",        email: "info@brightminds.com",    phone: "(214) 555-7004", location: "Frisco, TX",     rating: 4.6, reviews: 43,  status: "Verified",   revenue: "$22,100", activities: 6, bookings: 89,  avatar: "BM" },
  { id: 5, name: "Happy Feet Dance Academy",   owner: "Maria Santos",     category: "Dance",           email: "hello@happyfeet.com",     phone: "(972) 555-7005", location: "Richardson, TX", rating: 4.8, reviews: 156, status: "Verified",   revenue: "$31,700", activities: 7, bookings: 167, avatar: "HF" },
  { id: 6, name: "Coding Wizards Lab",         owner: "Aleksey Smirnov",  category: "STEM & Robotics", email: "contact@codingwizards.com",phone: "(469) 555-7006", location: "Plano, TX",      rating: 0.0, reviews: 0,   status: "Pending",    revenue: "$0",      activities: 0, bookings: 0,   avatar: "CW" },
  { id: 7, name: "Little Picassos Art",        owner: "Elena Rostova",    category: "Arts & Crafts",   email: "info@littlepicassos.com", phone: "(214) 555-7007", location: "Dallas, TX",     rating: 0.0, reviews: 0,   status: "Pending",    revenue: "$0",      activities: 0, bookings: 0,   avatar: "LP" },
];

export const ACTIVITIES = [
  { id: 1, name: "Robotics Basics",              vendor: "Dallas STEM Academy",       category: "STEM & Robotics", price: 120, duration: "8 weeks", ageGroup: "6–10 yrs", spots: 12, enrolled: 10, status: "Active"   },
  { id: 2, name: "Scratch Coding for Kids",      vendor: "Dallas STEM Academy",       category: "STEM & Robotics", price: 150, duration: "10 weeks",ageGroup: "8–14 yrs", spots: 15, enrolled: 12, status: "Active"   },
  { id: 3, name: "Beginner Soccer Program",      vendor: "Little Champs Sports Club", category: "Sports",          price: 95,  duration: "6 weeks", ageGroup: "5–12 yrs", spots: 20, enrolled: 16, status: "Active"   },
  { id: 4, name: "Creative Painting Workshop",   vendor: "Creative Kids Studio",      category: "Arts & Crafts",   price: 60,  duration: "4 weeks", ageGroup: "5–10 yrs", spots: 10, enrolled: 8,  status: "Active"   },
  { id: 5, name: "Kids Dance Foundations",       vendor: "Happy Feet Dance Academy",  category: "Dance",           price: 80,  duration: "8 weeks", ageGroup: "4–9 yrs",  spots: 16, enrolled: 14, status: "Active"   },
  { id: 6, name: "Math Confidence Tutoring",     vendor: "Bright Minds Tutoring",     category: "Tutoring",        price: 110, duration: "12 weeks",ageGroup: "6–14 yrs", spots: 8,  enrolled: 6,  status: "Active"   },
];

export const BOOKINGS = [
  { id: "BK001", parent: "Sarah Johnson",    child: "Emma Johnson",    activity: "Robotics Basics",              vendor: "Dallas STEM Academy",       category: "STEM & Robotics",       amount: 120, date: "Jun 1, 2024",   status: "Confirmed" },
  { id: "BK002", parent: "Emily Carter",     child: "Noah Carter",     activity: "Kids Dance Foundations",       vendor: "Happy Feet Dance Academy",  category: "Dance",                 amount: 80,  date: "Jun 3, 2024",   status: "Pending"   },
  { id: "BK003", parent: "Michael Brown",    child: "Liam Brown",      activity: "Beginner Soccer Program",      vendor: "Little Champs Sports Club", category: "Sports",                amount: 95,  date: "Jun 5, 2024",   status: "Confirmed" },
  { id: "BK004", parent: "Jessica Williams", child: "Olivia Williams", activity: "Creative Painting Workshop",   vendor: "Creative Kids Studio",      category: "Arts & Crafts",         amount: 60,  date: "May 28, 2024",  status: "Completed" },
  { id: "BK005", parent: "David Miller",     child: "Ava Miller",      activity: "Scratch Coding for Kids",      vendor: "Dallas STEM Academy",       category: "STEM & Robotics",       amount: 150, date: "Jun 8, 2024",   status: "Confirmed" },
  { id: "BK006", parent: "Emily Carter",     child: "Noah Carter",     activity: "Piano for Beginners",          vendor: "Bright Minds Tutoring",     category: "Music",                 amount: 110, date: "Jun 10, 2024",  status: "Confirmed" },
  { id: "BK007", parent: "Sarah Johnson",    child: "Emma Johnson",    activity: "Summer Science Camp",          vendor: "Dallas STEM Academy",       category: "Camps",                 amount: 200, date: "Jun 12, 2024",  status: "Confirmed" },
  { id: "BK008", parent: "Jessica Williams", child: "Olivia Williams", activity: "Math Confidence Tutoring",     vendor: "Bright Minds Tutoring",     category: "Tutoring",              amount: 110, date: "Jun 14, 2024",  status: "Pending"   },
  { id: "BK009", parent: "Michael Brown",    child: "Liam Brown",      activity: "Spanish for Kids",             vendor: "Bright Minds Tutoring",     category: "Language Learning",     amount: 90,  date: "Jun 15, 2024",  status: "Confirmed" },
  { id: "BK010", parent: "David Miller",     child: "Ava Miller",      activity: "Full-Day Creative Daycare",    vendor: "Creative Kids Studio",      category: "Daycare",               amount: 180, date: "Jun 16, 2024",  status: "Confirmed" },
  { id: "BK011", parent: "Sarah Johnson",    child: "Emma Johnson",    activity: "Adaptive Sports Program",      vendor: "Little Champs Sports Club", category: "Special Needs Programs",amount: 130, date: "Jun 17, 2024",  status: "Pending"   },
  { id: "BK012", parent: "Emily Carter",     child: "Noah Carter",     activity: "Kids Hip Hop Dance",           vendor: "Happy Feet Dance Academy",  category: "Dance",                 amount: 75,  date: "Jun 18, 2024",  status: "Confirmed" },
];

export const PAYMENTS = [
  { id: "PAY001", booking: "BK001", parent: "Sarah Johnson",    activity: "Robotics Basics",              amount: 120, method: "Credit Card", date: "Jun 1, 2024",  status: "Paid"    },
  { id: "PAY002", booking: "BK002", parent: "Emily Carter",     activity: "Kids Dance Foundations",       amount: 80,  method: "Debit Card",  date: "Jun 3, 2024",  status: "Pending" },
  { id: "PAY003", booking: "BK003", parent: "Michael Brown",    activity: "Beginner Soccer Program",      amount: 95,  method: "Credit Card", date: "Jun 5, 2024",  status: "Paid"    },
  { id: "PAY004", booking: "BK004", parent: "Jessica Williams", activity: "Creative Painting Workshop",   amount: 60,  method: "PayPal",      date: "May 28, 2024", status: "Paid"    },
  { id: "PAY005", booking: "BK005", parent: "David Miller",     activity: "Scratch Coding for Kids",      amount: 150, method: "Credit Card", date: "Jun 8, 2024",  status: "Paid"    },
  { id: "PAY006", booking: "BK006", parent: "Emily Carter",     activity: "Piano for Beginners",          amount: 110, method: "Credit Card", date: "Jun 10, 2024", status: "Paid"    },
  { id: "PAY007", booking: "BK007", parent: "Sarah Johnson",    activity: "Summer Science Camp",          amount: 200, method: "PayPal",      date: "Jun 12, 2024", status: "Paid"    },
  { id: "PAY008", booking: "BK008", parent: "Jessica Williams", activity: "Math Confidence Tutoring",     amount: 110, method: "Debit Card",  date: "Jun 14, 2024", status: "Pending" },
  { id: "PAY009", booking: "BK009", parent: "Michael Brown",    activity: "Spanish for Kids",             amount: 90,  method: "Credit Card", date: "Jun 15, 2024", status: "Paid"    },
  { id: "PAY010", booking: "BK010", parent: "David Miller",     activity: "Full-Day Creative Daycare",    amount: 180, method: "Credit Card", date: "Jun 16, 2024", status: "Paid"    },
  { id: "PAY011", booking: "BK011", parent: "Sarah Johnson",    activity: "Adaptive Sports Program",      amount: 130, method: "Debit Card",  date: "Jun 17, 2024", status: "Pending" },
  { id: "PAY012", booking: "BK012", parent: "Emily Carter",     activity: "Kids Hip Hop Dance",           amount: 75,  method: "Credit Card", date: "Jun 18, 2024", status: "Paid"    },
];

export const REVIEWS = [
  { id: 1, parent: "Sarah Johnson",    vendor: "Dallas STEM Academy",       activity: "Robotics Basics",            rating: 5.0,  comment: "Emma absolutely loves Robotics Basics! The instructors are fantastic and very patient with the kids. Emma comes home excited every single week. Highly recommend Dallas STEM Academy!", date: "Jun 10, 2024", status: "Published" },
  { id: 2, parent: "Jessica Williams", vendor: "Creative Kids Studio",       activity: "Creative Painting Workshop", rating: 4.8,  comment: "Olivia's creativity has blossomed since joining the painting workshop. The studio is well-equipped and the instructors are wonderfully encouraging. Great experience overall!", date: "Jun 5, 2024",  status: "Published" },
  { id: 3, parent: "Michael Brown",    vendor: "Little Champs Sports Club",  activity: "Beginner Soccer Program",    rating: 4.7,  comment: "Liam has improved his soccer skills tremendously. Coach Carlos is amazing with the kids and makes every practice fun and educational. Will definitely continue next semester.", date: "Jun 7, 2024",  status: "Published" },
];

export const CATEGORIES = [
  { id: 1,  name: "STEM & Robotics",        icon: "🤖", vendors: 2,  activities: 8,  color: "#FFC107" },
  { id: 2,  name: "Sports",                 icon: "⚽", vendors: 1,  activities: 5,  color: "#14213D" },
  { id: 3,  name: "Music",                  icon: "🎵", vendors: 2,  activities: 6,  color: "#10B981" },
  { id: 4,  name: "Dance",                  icon: "💃", vendors: 1,  activities: 7,  color: "#3B82F6" },
  { id: 5,  name: "Arts & Crafts",          icon: "🎨", vendors: 1,  activities: 3,  color: "#8B5CF6" },
  { id: 6,  name: "Camps",                  icon: "⛺", vendors: 3,  activities: 4,  color: "#F59E0B" },
  { id: 7,  name: "Tutoring",               icon: "📚", vendors: 1,  activities: 6,  color: "#EF4444" },
  { id: 8,  name: "Language Learning",      icon: "🌍", vendors: 2,  activities: 3,  color: "#06B6D4" },
  { id: 9,  name: "Daycare",                icon: "🏡", vendors: 4,  activities: 2,  color: "#84CC16" },
  { id: 10, name: "Special Needs Programs", icon: "💛", vendors: 1,  activities: 2,  color: "#F97316" },
];
