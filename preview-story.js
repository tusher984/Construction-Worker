(function () {
  const root = document.getElementById('story-root');

  // Scripts inserted through innerHTML stay inert until replaced.
  function activateScript(original) {
    const script = document.createElement('script');
    for (const attribute of original.attributes) {
      script.setAttribute(attribute.name, attribute.value);
    }
    script.textContent = original.textContent;
    original.replaceWith(script);
  }

  async function loadStory() {
    const response = await fetch('story-inline.html');
    if (!response.ok) throw new Error('story-inline.html returned HTTP ' + response.status);

    root.innerHTML = await response.text();
    root.querySelectorAll('script').forEach(activateScript);
  }

  loadStory().catch(function (error) {
    root.textContent = 'Could not load the story. Please reload the page.';
    console.error(error);
  });
})();
