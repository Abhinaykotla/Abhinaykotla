// Merges the js/data/*.js globals into one window.portfolioData object.
// The data scripts load before this one, so the merge runs right away. A page loads only the data it needs.
(function () {
    window.portfolioData = {
        ...window.personalData,
        education: window.educationData || [],
        skills: window.skillsData || [],
        experience: window.experienceData || [],
        projects: window.projectsData || [],
        map: window.mapData || null,
        lab: window.labData || [],
        demo: window.demoData || null,
        blogPosts: window.blogData || [],
        cliCommands: window.cliData || {}
    };
})();
