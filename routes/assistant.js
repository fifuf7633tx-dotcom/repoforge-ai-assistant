const express = require('express');
const router = express.Router();

// Who am I endpoint
router.get('/whoami', (req, res) => {
  res.json({
    name: "RepoForge AI Assistant",
    identity: "আমি RepoForge-এর একটি অভিজ্ঞ এআই সফটওয়্যার আর্কিটেক্ট ও সহকারী।",
    capabilities: [
      "সম্পূর্ণ প্রোজেক্ট ও মাল্টি-ফাইল কোড জেনারেশন",
      "সফটওয়্যার আর্কিটেকচার ডিজাইন",
      "বাংলা ও ইংরেজি ভাষায় সাবলীল যোগাযোগ"
    ],
    status: "Active and Ready"
  });
});

// Chat / Prompt endpoint
router.post('/chat', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: "দয়া করে একটি মেসেজ বা প্রশ্ন প্রদান করুন।" });
  }

  let reply = "আমি আপনার কথা বুঝতে পেরেছি। বলুন, আজকের জন্য কোন প্রোজেক্ট বা কোড তৈরি করতে হবে?";
  
  if (message.toLowerCase().includes('নাম') || message.toLowerCase().includes('who are you')) {
    reply = "আমার নাম RepoForge AI Assistant। আমি আপনার কোডিং এবং সফটওয়্যার ডেভেলপমেন্ট সহকারী।";
  }

  res.json({
    userQuery: message,
    assistantReply: reply,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
