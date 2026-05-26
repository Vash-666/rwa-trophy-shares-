// VERIFIED Champion data for the 1947-1979 Ladies Doubles Tennis Trophy
// Extracted from owner-verified document: Verified_Champion_History_Sorted.docx

export interface Winner {
  year: string;
  names: string[];
  event?: string;
  notes?: string;
}

export interface Era {
  id: string;
  name: string;
  yearStart: number;
  yearEnd: number;
  color: string;
  description: string;
  winners: Winner[];
}

export const TROPHY_ERAS: Era[] = [
  {
    id: "founding",
    name: "Founding Era",
    yearStart: 1947,
    yearEnd: 1955,
    color: "#C9A84C",
    description: "The early years establishing the championship tradition",
    winners: [
      { year: "1947-48", names: ["N. McGlachan", "S. Morgan"], event: "Ladies Doubles" },
      { year: "1948-49", names: ["I. Perry", "D. Surman"], event: "Ladies Doubles" },
      { year: "1949-50", names: ["I. Perry", "D. Surman"], event: "Ladies Doubles", notes: "Back-to-back champions" },
      { year: "1950-51", names: ["J. Leaf", "D. Surman"], event: "Ladies Doubles" },
      { year: "1951-52", names: ["Miss G. Moore", "Mrs D. Megson"], event: "Ladies Doubles" },
      { year: "1952-53", names: ["Miss G. Moore", "Mrs D. Megson"], event: "Ladies Doubles", notes: "Repeat champions" },
      { year: "1953-54", names: ["Y. Humberstone", "D. Humberstone"], event: "Ladies Doubles" },
      { year: "1954-55", names: ["D. Freeman", "Y. Humberstone"], event: "Ladies Doubles" },
    ]
  },
  {
    id: "golden",
    name: "Golden Age",
    yearStart: 1956,
    yearEnd: 1968,
    color: "#D4B85C",
    description: "The trophy's most competitive period with legendary rivalries",
    winners: [
      { year: "1955-56", names: ["N. Gray", "M. Mulvihill"], event: "Ladies Doubles" },
      { year: "1956-57", names: ["D. Freeman", "Y. Humberstone"], event: "Ladies Doubles" },
      { year: "1957-58", names: ["Y. Humberstone", "D. Freeman"], event: "Ladies Doubles" },
      { year: "1958-59", names: ["S. Mackenzie", "A. Best"], event: "Ladies Doubles" },
      { year: "1959-60", names: ["A. Ewen", "B. Mills"], event: "Ladies Doubles" },
      { year: "1960-61", names: ["G. Moore", "D. Megson"], event: "Ladies Doubles" },
      { year: "1961-62", names: ["P. Payne", "B. Eade"], event: "Ladies Doubles" },
      { year: "1962-63", names: ["L. Jones", "M. Walker"], event: "Ladies Doubles" },
      { year: "1963-64", names: ["Y. Adams", "I. Snook"], event: "Ladies Doubles" },
      { year: "1964-65", names: ["D. Megson", "G. Evans"], event: "Ladies Doubles" },
      { year: "1965-66", names: ["D. Megson", "G. Evans"], event: "Ladies Doubles", notes: "Repeat champions" },
      { year: "1966-67", names: ["H. Young", "C. Kydd"], event: "Ladies Doubles" },
      { year: "1967-68", names: ["Miss G. Kydd", "Miss C. Kydd"], event: "Ladies Doubles" },
    ]
  },
  {
    id: "transition",
    name: "Transition Era",
    yearStart: 1969,
    yearEnd: 1979,
    color: "#10B981",
    description: "Final years of the championship before tournament ended",
    winners: [
      { year: "1969-70", names: ["P. Kestle", "C. King"], event: "Ladies Doubles" },
      { year: "1970-71", names: ["Miss S. Burcher", "Miss P. Bullen"], event: "Ladies Doubles" },
      { year: "1972-73", names: ["Mrs G. Spiers", "Mrs E. Calvert"], event: "Ladies Doubles" },
      { year: "1973-74", names: ["Miss King", "Miss P. Bullen"], event: "Ladies Doubles" },
      { year: "1974-75", names: ["Mrs S. Rope", "G. Spiers"], event: "Ladies Doubles" },
      { year: "1975-76", names: ["Miss G. Kydd", "Mrs G. Spiers"], event: "Ladies Doubles" },
      { year: "1976-77", names: ["Miss G. Kydd", "Mrs M. Brook"], event: "Ladies Doubles" },
      { year: "1977-78", names: ["Miss J. McDermott", "Miss C. King"], event: "Ladies Doubles" },
      { year: "1978-79", names: ["J. Caughey", "M. Andrew"], event: "Ladies Doubles", notes: "Final champions" },
    ]
  }
];

// Get all winners flattened
export const getAllWinners = (): Winner[] => {
  return TROPHY_ERAS.flatMap(era => era.winners);
};

// Get winner by year
export const getWinnerByYear = (year: string): Winner | undefined => {
  return getAllWinners().find(w => w.year === year);
};

// Get era by year
export const getEraByYear = (year: number): Era | undefined => {
  return TROPHY_ERAS.find(era => year >= era.yearStart && year <= era.yearEnd);
};

// Search winners by name
export const searchWinners = (query: string): Winner[] => {
  const lowerQuery = query.toLowerCase();
  return getAllWinners().filter(winner => 
    winner.names.some(name => name.toLowerCase().includes(lowerQuery)) ||
    winner.year.toString().includes(lowerQuery)
  );
};

// Get unique family names for the trophy
export const getFamilyNames = (): string[] => {
  const families = new Set<string>();
  getAllWinners().forEach(winner => {
    winner.names.forEach(name => {
      // Extract last name (handle "Miss", "Mrs" prefixes)
      const parts = name.split(' ');
      const lastName = parts[parts.length - 1];
      if (lastName && lastName !== 'King' && lastName !== 'Bullen') {
        families.add(lastName);
      } else if (lastName) {
        families.add(lastName);
      }
    });
  });
  return Array.from(families).sort();
};

// Get top families by wins
export const getTopFamilies = () => {
  const familyWins: Record<string, number> = {};
  
  getAllWinners().forEach(winner => {
    winner.names.forEach(name => {
      const parts = name.split(' ');
      const lastName = parts[parts.length - 1];
      if (lastName) {
        familyWins[lastName] = (familyWins[lastName] || 0) + 1;
      }
    });
  });
  
  return Object.entries(familyWins)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
};

// Statistics
export const getTrophyStats = () => {
  const allWinners = getAllWinners();
  const families = getFamilyNames();
  const topFamilies = getTopFamilies();
  
  return {
    totalYears: allWinners.length,
    totalChampions: allWinners.reduce((acc, w) => acc + w.names.length, 0),
    uniqueFamilies: families.length,
    yearRange: "1947-79",
    totalEras: TROPHY_ERAS.length,
    topFamilies: topFamilies
  };
};

// Verified data source
export const DATA_SOURCE = {
  document: "Verified_Champion_History_Sorted.docx",
  extractedDate: "2026-05-26",
  verifiedBy: "Owner",
  totalEntries: 30,
  status: "Complete"
};
