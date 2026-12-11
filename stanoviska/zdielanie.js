const shareLink = document.querySelector('#share-statement');
const copyButton = document.querySelector('#copy-statement');
const shareStatus = document.querySelector('#share-status');
const statementUrl = document.querySelector('link[rel="canonical"]').href;
const shareData = { title: document.querySelector('h1').textContent, url: statementUrl };

if (navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
  shareLink.addEventListener('click', async event => {
    event.preventDefault();
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== 'AbortError') location.href = shareLink.href;
    }
  });
}

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(statementUrl);
    shareStatus.textContent = 'Odkaz bol skopírovaný.';
  } catch {
    const link = document.createElement('a');
    link.href = statementUrl;
    link.textContent = statementUrl;
    shareStatus.replaceChildren('Odkaz môžete skopírovať ručne: ', link);
  }
});
