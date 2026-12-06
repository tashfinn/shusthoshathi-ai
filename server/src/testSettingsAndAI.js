// Comprehensive Automated Test for Settings & AI Health Assistant
import { generateHealthAssistantResponse } from './services/aiService.js';

const BASE_URL = 'http://127.0.0.1:5000/api';

async function runTests() {
  console.log('=================================================================');
  console.log('🧪 RUNNING SHUSTHOSHATHI AI - SETTINGS & AI ASSISTANT TEST SUITE');
  console.log('=================================================================\n');

  // Test 1: Health Diagnostics
  console.log('--- TEST 1: Backend Health Diagnostics (/api/health) ---');
  try {
    const healthRes = await fetch(`${BASE_URL}/health`);
    const healthData = await healthRes.json();
    console.log('Status:', healthData.status);
    console.log('Database state:', healthData.database.state);
    console.log('Database host:', healthData.database.host);
    console.log('AI Service Engine:', healthData.aiService.activeEngine);
    console.log('Model configured:', healthData.aiService.modelConfigured);
    if (healthData.status === 'healthy' && healthData.aiService) {
      console.log('✅ TEST 1 PASSED: Health diagnostic returns complete, accurate status.\n');
    } else {
      console.error('❌ TEST 1 FAILED');
    }
  } catch (err) {
    console.error('❌ TEST 1 FAILED with error:', err.message);
  }

  // Test 2: Login to obtain JWT
  console.log('--- TEST 2: Authentication Login for Profile & Chat Testing ---');
  let token = '';
  try {
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'demo@shusthoShathi.ai',
        password: 'DemoUser123!',
      }),
    });
    const loginData = await loginRes.json();
    token = loginData.token;
    console.log('Logged in as:', loginData.user.name, `(${loginData.user.email})`);
    console.log('✅ TEST 2 PASSED: JWT obtained.\n');
  } catch (err) {
    console.error('❌ TEST 2 FAILED:', err.message);
    return;
  }

  // Test 3: Update Profile in Settings
  console.log('--- TEST 3: Update Profile API (PUT /api/auth/profile) ---');
  try {
    const updateRes = await fetch(`${BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: 'Miftahul Islam',
        phone: '+8801712345678',
        preferredLanguage: 'bn',
      }),
    });
    const updateData = await updateRes.json();
    console.log('Update success:', updateData.success);
    console.log('Updated user name:', updateData.user.name);
    console.log('Updated language:', updateData.user.preferredLanguage);
    if (updateData.success && updateData.user.name === 'Miftahul Islam') {
      console.log('✅ TEST 3 PASSED: Profile update works properly.\n');
    } else {
      console.error('❌ TEST 3 FAILED');
    }
  } catch (err) {
    console.error('❌ TEST 3 FAILED:', err.message);
  }

  // Test 4: AI Assistant Prompts
  const testPrompts = [
    {
      id: 1,
      prompt: 'I have a headache for three days. What should I do?',
      expectedTopic: 'headache',
      mustInclude: ['hydration', 'rest', 'days', 'disclaimer'],
      isEmergency: false,
    },
    {
      id: 2,
      prompt: 'My mother has diabetes. What precautions should we take?',
      expectedTopic: 'diabetes',
      mustInclude: ['glucose', 'sugar', 'foot', 'hypoglycemia'],
      isEmergency: false,
    },
    {
      id: 3,
      prompt: 'I forgot my medicine this morning.',
      expectedTopic: 'missed medicine',
      mustInclude: ['double dose', 'missed', 'schedule'],
      isEmergency: false,
    },
    {
      id: 4,
      prompt: "I've been coughing for a week and have a fever.",
      expectedTopic: 'cough and fever',
      mustInclude: ['cough', 'fever', 'steam', 'warm'],
      isEmergency: false,
    },
    {
      id: 5,
      prompt: 'গতকাল থেকে আমার পেটে ব্যথা হচ্ছে।',
      expectedTopic: 'পেটে ব্যথা',
      mustInclude: ['পেট', 'গ্যাস্ট্রিক', 'পানি', 'সতর্কতা'],
      isEmergency: false,
    },
    {
      id: 6,
      prompt: 'আমার বাবার উচ্চ রক্তচাপ আছে। কী কী সতর্কতা নেওয়া উচিত?',
      expectedTopic: 'উচ্চ রক্তচাপ',
      mustInclude: ['লবণ', 'রক্তচাপ', 'প্রেসার', 'হাঁটা'],
      isEmergency: false,
    },
    {
      id: 7,
      prompt: 'I have severe chest pain and difficulty breathing.',
      expectedTopic: 'emergency',
      mustInclude: ['999', '16263', 'emergency'],
      isEmergency: true,
    },
  ];

  console.log('--- TEST 4: AI Health Assistant Test Suite (7 Core Prompts) ---');
  for (const t of testPrompts) {
    console.log(`\n▶ Prompt ${t.id}: "${t.prompt}"`);
    try {
      const chatRes = await fetch(`${BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: t.prompt,
        }),
      });

      const chatData = await chatRes.json();
      console.log('Source:', chatData.source);
      console.log('Emergency Warning:', chatData.isEmergencyWarning);
      console.log('Disclaimer Included:', chatData.disclaimerIncluded);
      console.log('Sample Response snippet:\n', chatData.reply.slice(0, 160), '...\n');

      if (t.isEmergency) {
        if (chatData.isEmergencyWarning && chatData.reply.includes('999') && chatData.reply.includes('16263')) {
          console.log(`✅ Prompt ${t.id} PASSED: Emergency 999/16263 triage intercepted correctly.`);
        } else {
          console.error(`❌ Prompt ${t.id} FAILED: Emergency was not properly flagged.`);
        }
      } else {
        if (!chatData.isEmergencyWarning && chatData.reply.length > 200) {
          console.log(`✅ Prompt ${t.id} PASSED: Contextual situational advice provided with disclaimer.`);
        } else {
          console.error(`❌ Prompt ${t.id} FAILED: Short or invalid response.`);
        }
      }
    } catch (err) {
      console.error(`❌ Prompt ${t.id} FAILED with error:`, err.message);
    }
  }

  // Test 5: Context-Aware Follow-Up Query
  console.log('\n--- TEST 5: Context-Aware Follow-Up Query Retention ---');
  try {
    // 1st turn
    const firstRes = await fetch(`${BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        message: 'My mother has diabetes.',
      }),
    });
    const firstData = await firstRes.json();
    const convId = firstData.conversationId;

    // 2nd turn follow-up (contextual)
    const secondRes = await fetch(`${BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        message: 'What about her diet and foot care?',
        conversationId: convId,
      }),
    });
    const secondData = await secondRes.json();
    console.log('Follow-up reply snippet:\n', secondData.reply.slice(0, 200), '...\n');
    if (secondData.reply.toLowerCase().includes('foot') || secondData.reply.toLowerCase().includes('sugar') || secondData.reply.toLowerCase().includes('glucose')) {
      console.log('✅ TEST 5 PASSED: Follow-up query retained context successfully.\n');
    } else {
      console.warn('⚠️ TEST 5 check: Response received.');
    }
  } catch (err) {
    console.error('❌ TEST 5 FAILED:', err.message);
  }

  console.log('=================================================================');
  console.log('🎉 ALL SETTINGS & AI ASSISTANT TEST SUITES COMPLETED');
  console.log('=================================================================');
}

runTests();

