export async function downloadStandaloneHtml(filename = 'turkce-6-akilli-tahta.html'): Promise<void> {
  try {
    const res = await fetch('./turkce-6-akilli-tahta.html', { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      if (text.includes('<div id="root">')) {
        const blob = new Blob([text], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        return;
      }
    }
  } catch {
    // Fallback if opened from file:// or offline single-file context
  }

  const clone = document.documentElement.cloneNode(true) as HTMLElement;
  const rootEl = clone.querySelector('#root');
  if (rootEl) {
    rootEl.innerHTML = '';
  }
  const htmlContent = `<!doctype html>\n${clone.outerHTML}`;
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
