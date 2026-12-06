# Budget modeling script for ShusthoShathi AI
# Currency: BDT (Bangladeshi Taka)

# 1. Option A: Phased Implementation (MVP Core Release first: 42 working days)
# Cash out-of-pocket costs:
cash_costs_option_a = {
    'Domain (.com / .com.bd) & SSL Certificate (1 Year)': 3500,
    'Cloud Hosting & DB (DigitalOcean / AWS VPS - 6 mo staging & pilot)': 12000,
    'AI API Tokens for Bilingual Assistant (LLM pilot testing & triage)': 15000,
    'Bangladesh SMS Gateway API (SSL Wireless / Greenweb - 5,000 OTP/reminders)': 4500,
    'Cloud Object Storage (Prescriptions & Lab Reports - S3/B2 6 mo)': 3000,
    'Clinical Expert & General Physician Consultation Fee (3 sessions for guardrail verification)': 15000,
    'Usability Testing Incentives (20 caregiver participants @ BDT 300)': 6000,
    'Contingency Reserve (10% of out-of-pocket expenses)': 5900
}

total_cash_a = sum(cash_costs_option_a.values())

# Volunteer / Internal Engineering Labor (Valuation for academic & true-cost tracking):
# 5 Team Members working over 42 working days (approx 8.4 weeks)
# Student/Internal rate benchmark: BDT 250/hour (illustrative junior engineering rate)
# Average 15 hours/week per student * 5 members * 8.4 weeks = 630 hours
volunteer_hours_a = 630
volunteer_valuation_a = volunteer_hours_a * 250

# 2. Option B: Single Integrated Launch (Big-Bang release of all 12 modules at once: ~68 working days)
cash_costs_option_b = {
    'Domain (.com / .com.bd) & SSL Certificate (1 Year)': 3500,
    'Cloud Hosting & High-Availability DB (12 mo)': 28000,
    'AI API Tokens for Full Diagnostic Query Pilot': 32000,
    'Bangladesh SMS Gateway API (15,000 SMS for nationwide clinic booking)': 13500,
    'Cloud Object Storage & Document OCR API (Prescriptions & Records)': 14000,
    'Map API & Geocoding Quota (Google Maps API for Hospital/Pharmacy Finder)': 12000,
    'Clinical Expert & Regulatory Legal Consultation (Full medical audit)': 25000,
    'Usability Testing Incentives (50 participants across all modules)': 15000,
    'Contingency Reserve (15% due to higher scope complexity)': 21450
}

total_cash_b = sum(cash_costs_option_b.values())
volunteer_hours_b = 5 * 15 * 14 # 14 weeks = 1050 hours
volunteer_valuation_b = volunteer_hours_b * 250

print(f"Option A Cash Out-of-Pocket: BDT {total_cash_a:,.2f}")
print(f"Option A Internal Effort Valuation: {volunteer_hours_a} hrs = BDT {volunteer_valuation_a:,.2f}")
print(f"Option A Total Economic Cost: BDT {total_cash_a + volunteer_valuation_a:,.2f}")
print("-" * 50)
print(f"Option B Cash Out-of-Pocket: BDT {total_cash_b:,.2f}")
print(f"Option B Internal Effort Valuation: {volunteer_hours_b} hrs = BDT {volunteer_valuation_b:,.2f}")
print(f"Option B Total Economic Cost: BDT {total_cash_b + volunteer_valuation_b:,.2f}")

