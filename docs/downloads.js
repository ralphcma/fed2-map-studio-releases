const repository = 'ralphcma/fed2-map-studio-releases';
const releaseHeading = document.getElementById('release-heading');
const releaseSummary = document.getElementById('release-summary');
const downloads = document.getElementById('downloads');
const installer = document.getElementById('installer-link');
const portable = document.getElementById('portable-link');

function executable(assets, pattern) {
    return assets.find(asset => pattern.test(asset.name) && asset.name.toLowerCase().endsWith('.exe'));
}

try {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) throw new Error(response.status === 404 ? 'No public release has been published yet.' : 'The release feed is temporarily unavailable.');
    const release = await response.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const installerAsset = executable(assets, /setup|installer/i);
    const portableAsset = executable(assets, /portable/i);
    releaseHeading.textContent = release.name || release.tag_name || 'Latest release';
    releaseSummary.textContent = `Published ${new Date(release.published_at).toLocaleDateString()}.`;
    installer.href = installerAsset?.browser_download_url || release.html_url;
    portable.href = portableAsset?.browser_download_url || release.html_url;
    downloads.hidden = false;
} catch (error) {
    releaseHeading.textContent = 'The first release is being prepared';
    releaseSummary.textContent = error instanceof Error ? error.message : 'Open the Releases page to check again.';
}
