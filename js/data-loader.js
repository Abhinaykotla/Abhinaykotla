// Merges the js/data/*.js globals into one window.portfolioData object.
// The data scripts load before this one, so the merge runs right away.
(function () {
    window.portfolioData = {
        ...window.personalData,
        education: window.educationData || [],
        skills: window.skillsData || [],
        experience: window.experienceData || [],
        projects: window.projectsData || [],
        blogPosts: window.blogData || [],
        cliCommands: window.cliData || {}
    };
})();
