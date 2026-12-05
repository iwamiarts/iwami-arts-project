const form = document.querySelector('#biz-form');
if (form) {
  const output = document.querySelector('#biz-draft');
  form.querySelector('button').hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const message = Array.from(fields, ([name, value]) => value.trim() ? name + ': ' + value.trim() : '').filter(Boolean).join('\n\n');
    const subject = 'IWAMI ARTS PROJECT enquiry: ' + fields.get('Topic');
    output.querySelector('textarea').value = message;
    output.hidden = false;
    window.location.href = 'mailto:iwami_arts@yahoo.co.jp?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  });
}
