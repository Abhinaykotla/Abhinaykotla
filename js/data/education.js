// Degrees, newest first.
const educationData = [
    {
        degree: "MS in Computer Science",
        school: "The University of Texas at Arlington",
        dates: "Jan 2024 - Dec 2025",
        years: "2024 to 2025",
        detail: "GPA 4.0/4.0"
    },
    {
        degree: "BE in Computer Science",
        school: "Gandhi Institute of Technology and Management",
        dates: "Jun 2019 - Apr 2023",
        years: "2019 to 2023",
        detail: "CGPA 8.47/10"
    }
];

if (typeof window !== 'undefined') {
    window.educationData = educationData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = educationData;
}
