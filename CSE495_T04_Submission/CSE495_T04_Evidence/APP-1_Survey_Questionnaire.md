# ShusthoShathi AI — Caregiver Health-Management Survey (APP-1)
CSE495 Team 4, East West University. Paste each question into a Google Form. Keep the option wording exactly as written so the analysis script can read the CSV export.

**Intro text for the form:** We are students at East West University studying how families in Bangladesh manage medicines, doctor visits and health information. The survey takes about 4 minutes. It is anonymous: do not write names, phone numbers or medical details about anyone. You can stop at any time. Responses are used only for our CSE495 course report.

---

**Q1. Consent (required).** I am 18 or older and I agree to take part. — *Yes / No* (form ends if No)

**Q2. Do you manage health matters (medicines, doctor visits, tests) for yourself or a family member?** — *Yes, for family members / Yes, only for myself / No* (No = excluded from analysis)

**Q3. Your age group** — *18–24 / 25–34 / 35–44 / 45–59 / 60+*

**Q4. Where do you live?** — *Dhaka city / Other city / Town or upazila / Village*

**Q5. How many family members' health do you help manage (including yourself)?** — *1 / 2 / 3 / 4 or more*

**Q6. Does anyone you care for take regular medicine for a long-term condition (e.g. diabetes, blood pressure)?** — *Yes / No / Not sure*

**Q7. How do you currently keep track of medicines and schedules?** (tick all) — *Memory / Paper prescription or notebook / Phone alarm / A mobile app / Someone else reminds / Nothing in particular*

**Q8. In the last month, how often was a dose missed or taken late by someone you care for?** — *Never / Once or twice / 3–5 times / More than 5 times / Don't know*

**Q9. How do you keep track of doctor appointments and old prescriptions?** (tick all) — *Paper file at home / Photos on phone / Messages (WhatsApp/Messenger) / Memory / A health app / Don't keep them*

**Q10. Where do you usually look for general health information first?** (tick up to 2) — *Doctor or pharmacist / Family or friends / Google or websites / Facebook or YouTube / Shastho Batayon 16263 / AI chatbot (e.g. ChatGPT)*

**Q11. In an emergency, would you know which number to call within 1 minute?** — *Yes, I know / I would have to search / No*

**Q12. How useful would each feature be?** (1 = not useful, 5 = very useful) — rows: *Medicine reminders / Doctor appointment organiser / Family health profiles in one place / Emergency numbers and contacts / AI assistant for general health questions*

**Q13. Which language would you prefer to use?** — *Bangla / English / Both*

**Q14. How concerned are you about storing family health information in an app?** — *Not concerned / Slightly / Moderately / Very concerned*

**Q15. Would you trust general health information from an AI assistant if it clearly says it does not diagnose and tells you when to see a doctor?** — *Yes / Maybe / No*

**Q16. Would you use a free web app like this?** — *Definitely / Probably / Not sure / Probably not / Definitely not*

**Q17. If a premium version (e.g. SMS reminders, more family members) cost a small monthly fee, the most you would pay:** — *Nothing / BDT 50 / BDT 100 / BDT 200 / More than BDT 200*

**Q18. (Optional) What is the hardest part of managing family health today?** — short text. Ask respondents not to include names or personal medical details.

---
**Recruitment and validity rules (record in the report):** share via each member's own networks (class groups, family groups, neighbours, Facebook groups for caregivers). Record the date range. Valid response = Q1 Yes AND Q2 not "No" AND Q12 answered. Remove exact duplicate submissions (same timestamp minute + identical answers). Number valid responses S01, S02… in submission order. Target ≥ 50 valid.

---
**Fielding record.** Launched as a Google Form on 6 December 2026, about 4:33 PM Dhaka time. Respondent link: https://forms.gle/NYuefhGPtwrjCbP9. Responses go to the linked Google Sheet owned by the Project Manager (not shared publicly). To analyse: download the sheet as CSV and run `python3 APP-1_Survey_Analysis/analyse_survey.py responses.csv`.
