// Prepares an email draft; it does not send or store form submissions.
(function () {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var data = new FormData(form);
    var subject = 'Website inquiry from ' + data.get('name');
    var body = [
      'Name: ' + data.get('name'),
      'Business: ' + (data.get('business') || 'Not provided'),
      'Email: ' + data.get('email'),
      'Current website: ' + (data.get('website') || 'Not provided'),
      'Project type: ' + data.get('project'),
      '', 'Project details:', data.get('details')
    ].join('\n');
    status.hidden = false;
    status.textContent = 'Your email app should open with a draft. Please review it and press Send. If it does not open, email us directly using the address alongside this form.';
    window.location.href = 'mailto:hbiffepivetta@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
