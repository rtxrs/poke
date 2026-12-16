// @ts-nocheck
document.addEventListener('DOMContentLoaded', () => {
    const rankingsGrid = document.getElementById('rankings-grid');
    if (!rankingsGrid) return;

    rankingsGrid.addEventListener('click', (event) => {
        const target = event.target;
        const rankingColumn = target.closest('.ranking-column');
        if (!rankingColumn) return;

        const rows = rankingColumn.querySelectorAll('tbody tr');
        const showMoreBtn = rankingColumn.querySelector('.show-more-btn');
        const showLessBtn = rankingColumn.querySelector('.show-less-btn');

        if (target.closest('.show-more-btn')) {
            rows.forEach((tr) => tr.classList.remove('d-none'));
            if (showMoreBtn) showMoreBtn.classList.add('d-none');
            if (showLessBtn) showLessBtn.classList.remove('d-none');
        }

        if (target.closest('.show-less-btn')) {
            rows.forEach((tr, index) => {
                if (index >= 10) {
                    tr.classList.add('d-none');
                }
            });
            if (showMoreBtn) showMoreBtn.classList.remove('d-none');
            if (showLessBtn) showLessBtn.classList.add('d-none');
        }
    });
});
