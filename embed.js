// Click-to-load dashboard embeds: each .lazy-embed shows a screenshot until the visitor
// clicks its launch button, so page views don't wake the shinyapps.io server.
document.querySelectorAll('.lazy-embed').forEach((embed) => {
    const launch = embed.querySelector('.embed-launch');
    const preview = embed.querySelector('.embed-preview');
    const loading = embed.querySelector('.embed-loading');

    launch.addEventListener('click', () => {
        const frame = document.createElement('iframe');
        frame.src = embed.dataset.src;
        frame.title = embed.dataset.title;
        frame.addEventListener('load', () => { loading.hidden = true; });

        preview.hidden = true;
        loading.hidden = false;
        embed.appendChild(frame);
    });
});
