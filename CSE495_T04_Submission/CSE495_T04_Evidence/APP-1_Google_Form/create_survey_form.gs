/**
 * ShusthoShathi AI — APP-1 caregiver survey, built as a Google Form.
 * HOW TO RUN (about 2 minutes):
 * 1. Open https://script.google.com signed in to mwtsfn@gmail.com (recommended owner; the EWU account is added as editor).
 * 2. New project -> delete the sample code -> paste this whole file -> Save.
 * 3. Pick "createSurvey" in the function box -> Run -> Review permissions -> Allow.
 * 4. Open View -> Logs (Execution log). Copy the SHARE link and the EDIT link.
 * The form is created in that account's Drive, with a linked response Sheet (File -> Download -> CSV).
 */
function createSurvey() {
  var form = FormApp.create('ShusthoShathi AI — Family Health Management Survey (CSE495, EWU)');
  form.setDescription(
    'We are students at East West University studying how families in Bangladesh manage medicines, ' +
    'doctor visits and health information. The survey takes about 4 minutes. It is anonymous: do not ' +
    'write names, phone numbers or medical details about anyone. You can stop at any time. Responses ' +
    'are used only for our CSE495 course report.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false); // no Google sign-in needed for respondents
  form.setAllowResponseEdits(false);
  form.setProgressBar(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Thank you! Your response has been recorded.');

  // Q1 consent: "No" submits and ends the form.
  var q1 = form.addMultipleChoiceItem()
    .setTitle('Q1. Consent: I am 18 or older and I agree to take part.')
    .setRequired(true);
  var mainPage = form.addPageBreakItem().setTitle('Survey');
  q1.setChoices([
    q1.createChoice('Yes', FormApp.PageNavigationType.CONTINUE),
    q1.createChoice('No', FormApp.PageNavigationType.SUBMIT)
  ]);

  function single(title, options) {
    form.addMultipleChoiceItem().setTitle(title).setChoiceValues(options).setRequired(true);
  }
  function multi(title, options, help) {
    var it = form.addCheckboxItem().setTitle(title).setChoiceValues(options).setRequired(true);
    if (help) it.setHelpText(help);
    return it;
  }

  single('Q2. Do you manage health matters (medicines, doctor visits, tests) for yourself or a family member?',
    ['Yes, for family members', 'Yes, only for myself', 'No']);
  single('Q3. Your age group', ['18–24', '25–34', '35–44', '45–59', '60+']);
  single('Q4. Where do you live?', ['Dhaka city', 'Other city', 'Town or upazila', 'Village']);
  single("Q5. How many family members' health do you help manage (including yourself)?",
    ['1', '2', '3', '4 or more']);
  single('Q6. Does anyone you care for take regular medicine for a long-term condition (e.g. diabetes, blood pressure)?',
    ['Yes', 'No', 'Not sure']);
  multi('Q7. How do you currently keep track of medicines and schedules?',
    ['Memory', 'Paper prescription or notebook', 'Phone alarm', 'A mobile app', 'Someone else reminds', 'Nothing in particular'],
    'Tick all that apply.');
  single('Q8. In the last month, how often was a dose missed or taken late by someone you care for?',
    ['Never', 'Once or twice', '3–5 times', 'More than 5 times', "Don't know"]);
  multi('Q9. How do you keep track of doctor appointments and old prescriptions?',
    ['Paper file at home', 'Photos on phone', 'Messages (WhatsApp/Messenger)', 'Memory', 'A health app', "Don't keep them"],
    'Tick all that apply.');
  var q10 = multi('Q10. Where do you usually look for general health information first?',
    ['Doctor or pharmacist', 'Family or friends', 'Google or websites', 'Facebook or YouTube', 'Shastho Batayon 16263', 'AI chatbot (e.g. ChatGPT)'],
    'Tick up to 2.');
  q10.setValidation(FormApp.createCheckboxValidation()
    .setHelpText('Please tick at most 2.').requireSelectAtMost(2).build());
  single('Q11. In an emergency, would you know which number to call within 1 minute?',
    ['Yes, I know', 'I would have to search', 'No']);
  form.addGridItem()
    .setTitle('Q12. How useful would each feature be?')
    .setHelpText('1 = not useful, 5 = very useful')
    .setRows(['Medicine reminders', 'Doctor appointment organiser', 'Family health profiles in one place',
              'Emergency numbers and contacts', 'AI assistant for general health questions'])
    .setColumns(['1', '2', '3', '4', '5'])
    .setRequired(true);
  single('Q13. Which language would you prefer to use?', ['Bangla', 'English', 'Both']);
  single('Q14. How concerned are you about storing family health information in an app?',
    ['Not concerned', 'Slightly', 'Moderately', 'Very concerned']);
  single('Q15. Would you trust general health information from an AI assistant if it clearly says it does not diagnose and tells you when to see a doctor?',
    ['Yes', 'Maybe', 'No']);
  single('Q16. Would you use a free web app like this?',
    ['Definitely', 'Probably', 'Not sure', 'Probably not', 'Definitely not']);
  single('Q17. If a premium version (e.g. SMS reminders, more family members) cost a small monthly fee, the most you would pay:',
    ['Nothing', 'BDT 50', 'BDT 100', 'BDT 200', 'More than BDT 200']);
  form.addParagraphTextItem()
    .setTitle('Q18. (Optional) What is the hardest part of managing family health today?')
    .setHelpText('Please do not include names or personal medical details.')
    .setRequired(false);

  // Linked response Sheet (for CSV export).
  var ss = SpreadsheetApp.create('ShusthoShathi AI Survey — Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // Open for responses. Newer Google rules can create forms unpublished; publish if supported.
  try { if (typeof form.setPublished === 'function') { form.setPublished(true); } } catch (e) { Logger.log('Publish manually: click Publish in the form editor.'); }
  form.setAcceptingResponses(true);

  // Give both of Tashfin's accounts edit access to the form and the response Sheet.
  var editors = ['mwtsfn@gmail.com', '2022-3-60-034@std.ewubd.edu'];
  editors.forEach(function (email) {
    try { form.addEditor(email); } catch (e) { Logger.log('Could not add form editor ' + email + ': ' + e); }
    try { ss.addEditor(email); } catch (e) { Logger.log('Could not add sheet editor ' + email + ': ' + e); }
  });

  var share = form.getPublishedUrl();
  try { share = form.shortenFormUrl(share); } catch (e) {}
  Logger.log('SHARE link (send to respondents): ' + share);
  Logger.log('EDIT link (team only): ' + form.getEditUrl());
  Logger.log('RESPONSE SHEET: ' + ss.getUrl());
  Logger.log('Owner account: ' + Session.getActiveUser().getEmail());
}
