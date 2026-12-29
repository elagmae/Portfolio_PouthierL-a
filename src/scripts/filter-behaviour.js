document.querySelectorAll("[data-project-filter]").forEach((scope) => {
    scope.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const button = event.target.closest("[data-filter-value]");
        if (!button || !scope.contains(button)) return;

        const selectedFilter = button.dataset.filterValue;

        scope.querySelectorAll("[data-filter-value]").forEach((filterButton) => {
            filterButton.setAttribute("aria-pressed", String(filterButton === button));
        });

        scope.querySelectorAll("[data-project-tags]").forEach((project) => {
            const tags = (project.dataset.projectTags ?? "")
                .split(",")
                .map((tag) => tag.trim().toLowerCase());
            project.hidden = selectedFilter !== "all" && !tags.includes(selectedFilter ?? "");
        });
    });
});