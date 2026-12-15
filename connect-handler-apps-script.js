// Little Legends connect form handler
// Receives the Connect page form and emails leadership@littlelegendsloft.com
// Replaces FormSubmit (messages were landing in spam). Dec 14, 2026.

function doPost(e) {
  var p = e.parameter;
  var myEmail = 'leadership@littlelegendsloft.com';

  var subject = 'New Contact Form Submission - Little Legends';
  var body = 'A new message was submitted on legendschildcare.com\n\n' +
    'Topic: ' + (p['Topic'] || '') + '\n' +
    'Parent Name: ' + (p['parent-first-name'] || '') + ' ' + (p['parent-last-name'] || '') + '\n' +
    'Email: ' + (p['email'] || '') + '\n' +
    'Phone: ' + (p['phone'] || '') + '\n' +
    'Child Name: ' + (p['child-name'] || '') + '\n' +
    'Child Birthday: ' + (p['child-birthday'] || '') + '\n' +
    'Desired Start Date: ' + (p['start-date'] || '') + '\n\n' +
    'Message:\n' + (p['message'] || '');

  MailApp.sendEmail({
    to: myEmail,
    replyTo: p['email'] || myEmail,
    subject: subject,
    body: body
  });

  return HtmlService.createHtmlOutput(
    '<script>window.top.location.href = "https://legendschildcare.com/pages/thank-you-contact.html";</script>'
  );
}
