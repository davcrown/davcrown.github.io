// Click-to-load dashboard embeds: each .lazy-embed shows a screenshot until the visitor
// clicks its launch button, so page views don't wake the shinyapps.io server.
document.querySelectorAll('.lazy-embed').forEach(function (embed) {
    var launch = embed.querySelector('.embed-launch');
    if (!launch) return;
    launch.addEventListener('click', function () {
        var loading = embed.querySelector('.embed-loading');
        var frame = document.createElement('iframe');
        frame.src = embed.dataset.src;
        frame.title = embed.dataset.title;
        frame.loading = 'lazy';
        var preview = embed.querySelector('.embed-preview');
        frame.addEventListener('load', function () {
            if (loading) loading.hidden = true;
            embed.classList.add('is-loaded');
        });
        if (preview) preview.hidden = true;
        if (loading) loading.hidden = false;
        embed.classList.add('is-live');
        embed.appendChild(frame);
    });
});
