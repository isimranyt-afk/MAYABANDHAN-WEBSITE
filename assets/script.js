const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


(async function loadVerifiedAndroidRelease() {
  const downloadButton = document.getElementById('apk-download');
  const note = document.getElementById('download-note');
  const versionLabel = document.getElementById('apk-release-version');
  if (!downloadButton) return;

  try {
    const response = await fetch('https://api.github.com/repos/isimranyt-afk/MAYABANDHAN/releases?per_page=30', {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Release lookup unavailable');
    const releases = await response.json();
    const release = releases
      .filter(item => !item.draft && !item.prerelease && /^android-release-\d+$/.test(item.tag_name))
      .sort((a, b) => new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at))[0];
    const apk = release && (release.assets || []).find(asset => asset.name === 'MAYABANDHAN-Android.apk');
    const checksum = release && (release.assets || []).find(asset => asset.name === 'MAYABANDHAN-Android.apk.sha256');

    if (!release || !apk || !checksum) return;
    downloadButton.href = apk.browser_download_url;
    downloadButton.style.display = 'inline-flex';
    downloadButton.setAttribute('aria-label', 'Download the latest verified signed MAYABANDHAN Android APK');
    if (note) note.textContent = 'Latest signed Android APK is ready. Web app content and features continue to update automatically from the hosted service.';
    if (versionLabel) versionLabel.textContent = release.name || release.tag_name;
  } catch (error) {
    if (note) note.textContent = 'Open MAYABANDHAN in Chrome and install the PWA. Hosted app updates are delivered automatically; a direct APK link appears when a verified signed release is available.';
  }
})();


/* MAYABANDHAN website multilingual content */
(() => {
  const translations = {
    "About":["পরিচিতি","परिचय"],"Features":["ফিচারসমূহ","विशेषताएँ"],"Royale":["রয়্যাল","रॉयल"],"Plans":["প্ল্যান","प्लान"],"Support":["সাপোর্ট","सहायता"],"Get the app":["অ্যাপ নিন","ऐप प्राप्त करें"],
    "A COMMUNITY FOR REAL CONNECTIONS":["বাস্তব সম্পর্কের একটি কমিউনিটি","सच्चे जुड़ाव का एक समुदाय"],"Real people.":["বাস্তব মানুষ।","असली लोग।"],"Real connections.":["বাস্তব সম্পর্ক।","सच्चे रिश्ते।"],
    "Meet new people, build genuine friendships and share the moments that make life memorable. MAYABANDHAN brings conversations, creativity and community together in one welcoming place.":["নতুন মানুষের সঙ্গে পরিচিত হন, সত্যিকারের বন্ধুত্ব গড়ুন এবং জীবনের স্মরণীয় মুহূর্তগুলো ভাগ করে নিন। MAYABANDHAN কথোপকথন, সৃজনশীলতা ও কমিউনিটিকে এক সুন্দর জায়গায় একত্র করে।","नए लोगों से मिलें, सच्ची दोस्ती बनाएँ और ज़िंदगी के यादगार पल साझा करें। MAYABANDHAN बातचीत, रचनात्मकता और समुदाय को एक स्वागतपूर्ण जगह पर जोड़ता है।"],
    "Discover MAYABANDHAN":["MAYABANDHAN-কে জানুন","MAYABANDHAN को जानें"],"Explore features":["ফিচারগুলো দেখুন","विशेषताएँ देखें"],"A community built around":["বাস্তব মানবিক সম্পর্ককে ঘিরে গড়া কমিউনিটি","सच्चे मानवीय जुड़ाव पर बना समुदाय"],"real human connection":["বাস্তব মানবিক সম্পর্ক","सच्चा मानवीय जुड़ाव"],"SCROLL TO EXPLORE":["আরও দেখতে স্ক্রল করুন","देखने के लिए स्क्रॉल करें"],
    "01 / THE IDEA":["০১ / ভাবনা","०१ / विचार"],"Connection is":["সম্পর্কই","जुड़ाव ही"],"what makes us human.":["আমাদের মানুষ করে তোলে।","हमें इंसान बनाता है।"],"MAYABANDHAN is a social community designed to bring people closer through conversation, shared moments, and friendly experiences.":["MAYABANDHAN হলো এমন একটি সামাজিক কমিউনিটি, যা কথোপকথন, ভাগ করা মুহূর্ত ও বন্ধুত্বপূর্ণ অভিজ্ঞতার মাধ্যমে মানুষকে কাছাকাছি আনে।","MAYABANDHAN एक सोशल कम्युनिटी है, जो बातचीत, साझा पलों और दोस्ताना अनुभवों के ज़रिए लोगों को करीब लाने के लिए बनाई गई है।"],
    "Whether you are meeting someone new or keeping up with friends, find space to express yourself and stay connected.":["নতুন কারও সঙ্গে পরিচিত হওয়া হোক বা বন্ধুদের খোঁজ রাখা—নিজেকে প্রকাশ করুন এবং সবার সঙ্গে যুক্ত থাকুন।","चाहे आप किसी नए व्यक्ति से मिल रहे हों या दोस्तों से जुड़े रहना चाहते हों, यहाँ खुद को व्यक्त करने और जुड़े रहने की जगह पाएँ।"],"Get to know the experience":["অভিজ্ঞতাটি সম্পর্কে জানুন","इस अनुभव को जानें"],
    "People first":["মানুষই আগে","लोग सबसे पहले"],"Made for human connection.":["মানুষের সঙ্গে সম্পর্ক গড়ার জন্য তৈরি।","मानवीय जुड़ाव के लिए बनाया गया।"],"Share freely":["মন খুলে ভাগ করুন","खुलकर साझा करें"],"Stories, status and moments.":["স্টোরি, স্ট্যাটাস ও মুহূর্ত।","स्टोरी, स्टेटस और पल।"],"Play together":["একসঙ্গে খেলুন","मिलकर खेलें"],"Fun community experiences.":["কমিউনিটির মজার অভিজ্ঞতা।","समुदाय के मज़ेदार अनुभव।"],
    "02 / WHAT YOU CAN DO":["০২ / আপনি যা করতে পারেন","०२ / आप क्या कर सकते हैं"],"More ways to":["আরও অনেকভাবে","जुड़ने के और"],"connect.":["যুক্ত থাকুন।","तरीके।"],"Everything comes together in one welcoming social space.":["সবকিছু এক বন্ধুত্বপূর্ণ সামাজিক পরিসরে একসঙ্গে।","सब कुछ एक स्वागतपूर्ण सोशल स्पेस में।"],
    "Profiles & friendships":["প্রোফাইল ও বন্ধুত্ব","प्रोफ़ाइल और दोस्ती"],"Build your profile, choose an avatar, send friend requests and grow your circle. View member profiles and manage your connections in one place.":["নিজের প্রোফাইল তৈরি করুন, অ্যাভাটার বেছে নিন, বন্ধুত্বের অনুরোধ পাঠান এবং পরিচিতির পরিধি বাড়ান। সদস্যদের প্রোফাইল দেখুন ও এক জায়গা থেকেই যোগাযোগ পরিচালনা করুন।","अपनी प्रोफ़ाइल बनाएँ, अवतार चुनें, फ्रेंड रिक्वेस्ट भेजें और अपना दायरा बढ़ाएँ। सदस्यों की प्रोफ़ाइल देखें और अपने संपर्क एक ही जगह संभालें।"],
    "MEET YOUR COMMUNITY":["আপনার কমিউনিটির সঙ্গে পরিচিত হন","अपने समुदाय से मिलें"],"Live Chat & direct messages":["লাইভ চ্যাট ও সরাসরি বার্তা","लाइव चैट और डायरेक्ट मैसेज"],"Find active members, browse All, Friend and Favorite lists, and exchange live messages with delivery and read indicators.":["সক্রিয় সদস্যদের খুঁজুন, All, Friend ও Favorite তালিকা দেখুন এবং মেসেজ পৌঁছানো ও পড়ার চিহ্নসহ সরাসরি বার্তা আদান-প্রদান করুন।","सक्रिय सदस्यों को खोजें, All, Friend और Favorite सूचियाँ देखें और मैसेज डिलीवरी व रीड संकेतों के साथ लाइव संदेश भेजें।"],"IN THE MOMENT":["এই মুহূর্তে","इसी पल"],
    "Stories & Status":["স্টোরি ও স্ট্যাটাস","स्टोरी और स्टेटस"],"Share short-lived status updates, view friends’ stories, and react with likes or comments. Your moments have a place to shine.":["স্বল্প সময়ের স্ট্যাটাস শেয়ার করুন, বন্ধুদের স্টোরি দেখুন এবং লাইক বা মন্তব্যের মাধ্যমে প্রতিক্রিয়া জানান। আপনার মুহূর্তগুলোকে তুলে ধরুন।","कम समय वाले स्टेटस साझा करें, दोस्तों की स्टोरी देखें और लाइक या कमेंट से प्रतिक्रिया दें। आपके पलों को चमकने की जगह मिलेगी।"],"YOUR STORY, YOUR WAY":["আপনার স্টোরি, আপনার মতো","आपकी स्टोरी, आपके अंदाज़ में"],
    "Voice & video calling":["ভয়েস ও ভিডিও কল","वॉइस और वीडियो कॉल"],"Connect more personally with in-app calling features. Microphone access is requested when a voice feature needs it.":["অ্যাপের কলিং ফিচারের মাধ্যমে আরও ব্যক্তিগতভাবে যুক্ত হন। ভয়েস ফিচারের প্রয়োজন হলে মাইক্রোফোন ব্যবহারের অনুমতি চাওয়া হয়।","ऐप के कॉलिंग फीचर्स से और व्यक्तिगत रूप से जुड़ें। वॉइस फीचर के लिए ज़रूरत पड़ने पर माइक्रोफ़ोन की अनुमति माँगी जाती है।"],"CLOSER CONVERSATIONS":["আরও কাছের কথোপকথন","और करीब से बातचीत"],
    "Character conversations":["ক্যারেক্টার কথোপকথন","कैरेक्टर बातचीत"],"Explore ten conversation styles, keep chat history and choose the experience that suits your mood. Bengali, Hindi and English are available.":["দশ ধরনের কথোপকথনের ধরন দেখুন, চ্যাটের ইতিহাস রাখুন এবং মনের মতো অভিজ্ঞতা বেছে নিন। বাংলা, হিন্দি ও ইংরেজি রয়েছে।","बातचीत की दस शैलियाँ देखें, चैट हिस्ट्री रखें और अपने मूड के अनुसार अनुभव चुनें। বাংলা, हिंदी और English उपलब्ध हैं।"],"A CHAT FOR EVERY MOOD":["প্রতিটি মুডের জন্য চ্যাট","हर मूड के लिए चैट"],
    "MAYA ELITE games":["MAYA ELITE গেমস","MAYA ELITE गेम्स"],"Enjoy Ludo, Solguti, Chess, Snakes & Ladders and Carrom, with friend invitations and quick-match options where available.":["লুডু, সোলগুটি, দাবা, সাপলুডু ও ক্যারম খেলুন। যেখানে সুবিধা রয়েছে, বন্ধুদের আমন্ত্রণ জানান বা দ্রুত ম্যাচে যোগ দিন।","लूडो, सोलगुटी, शतरंज, साँप-सीढ़ी और कैरम खेलें। जहाँ उपलब्ध हो, दोस्तों को बुलाएँ या क्विक मैच खेलें।"],"PLAY TOGETHER":["একসঙ্গে খেলুন","मिलकर खेलें"],
    "Quiz & leaderboard":["কুইজ ও লিডারবোর্ড","क्विज़ और लीडरबोर्ड"],"Explore quiz categories, earn points, track your progress and see the Top 200 leaderboard. Two quiz answers are free each day.":["কুইজের বিভাগগুলো দেখুন, পয়েন্ট অর্জন করুন, অগ্রগতি দেখুন এবং Top 200 লিডারবোর্ড দেখুন। প্রতিদিন দুটি কুইজের উত্তর বিনামূল্যে দেওয়া যায়।","क्विज़ श्रेणियाँ देखें, अंक कमाएँ, अपनी प्रगति ट्रैक करें और Top 200 लीडरबोर्ड देखें। हर दिन दो क्विज़ उत्तर मुफ़्त हैं।"],"CHALLENGE YOURSELF":["নিজেকে চ্যালেঞ্জ করুন","खुद को चुनौती दें"],
    "REFER+ rewards":["REFER+ পুরস্কার","REFER+ रिवॉर्ड"],"Share your personal referral link, follow your referral progress, explore membership levels and see the community leaderboard.":["নিজের রেফারেল লিংক শেয়ার করুন, রেফারেলের অগ্রগতি দেখুন, মেম্বারশিপের স্তর জানুন এবং কমিউনিটি লিডারবোর্ড দেখুন।","अपना रेफ़रल लिंक साझा करें, प्रगति देखें, मेंबरशिप स्तर जानें और कम्युनिटी लीडरबोर्ड देखें।"],"GROW TOGETHER":["একসঙ্গে এগিয়ে চলুন","साथ बढ़ें"],
    "Membership, notifications & support":["মেম্বারশিপ, নোটিফিকেশন ও সাপোর্ট","मेंबरशिप, नोटिफ़िकेशन और सहायता"],"Review membership options in the app, receive account notifications and use the built-in Help & Support center for prepared answers in Bengali, Hindi and English.":["অ্যাপে মেম্বারশিপের বিকল্প দেখুন, অ্যাকাউন্টের নোটিফিকেশন পান এবং বাংলা, হিন্দি ও ইংরেজিতে প্রস্তুত উত্তর পেতে Help & Support ব্যবহার করুন।","ऐप में मेंबरशिप विकल्प देखें, अकाउंट नोटिफ़िकेशन पाएँ और हिंदी, বাংলা व English में तैयार जवाबों के लिए Help & Support का उपयोग करें।"],"ONE CONNECTED EXPERIENCE":["একটি সংযুক্ত অভিজ্ঞতা","एक जुड़ा हुआ अनुभव"],
    "03 / A SPECIAL EXPERIENCE":["০৩ / বিশেষ অভিজ্ঞতা","०३ / खास अनुभव"],"✦ THE PREMIUM GAME SPACE":["✦ প্রিমিয়াম গেম স্পেস","✦ प्रीमियम गेम स्पेस"],"Step into MAYABANDHAN":["MAYABANDHAN-এ প্রবেশ করুন","MAYABANDHAN में कदम रखें"],"ROYALE":["রয়্যাল","रॉयल"],"Step into MAYABANDHAN ROYALE for a more playful side of the experience. Explore the game space, take on friendly challenges and enjoy something different with the community.":["আরও মজার অভিজ্ঞতার জন্য MAYABANDHAN ROYALE-এ প্রবেশ করুন। গেম স্পেস ঘুরে দেখুন, বন্ধুত্বপূর্ণ চ্যালেঞ্জ নিন এবং কমিউনিটির সঙ্গে নতুন কিছু উপভোগ করুন।","एक मज़ेदार अनुभव के लिए MAYABANDHAN ROYALE में आएँ। गेम स्पेस देखें, दोस्ताना चुनौतियाँ लें और समुदाय के साथ कुछ अलग आनंद लें।"],"Explore in the app":["অ্যাপে ঘুরে দেখুন","ऐप में देखें"],
    "04 / MEMBERSHIP":["০৪ / মেম্বারশিপ","०४ / मेंबरशिप"],"More time to":["আরও বেশি সময়","और अधिक समय"],"stay connected.":["যুক্ত থাকার জন্য।","जुड़े रहने के लिए।"],"These are the subscription options currently configured in MAYABANDHAN. Choose a duration in the app and review the final amount before payment.":["MAYABANDHAN-এ বর্তমানে এই সাবস্ক্রিপশন প্ল্যানগুলো রয়েছে। অ্যাপে মেয়াদ বেছে নিয়ে পেমেন্টের আগে চূড়ান্ত মূল্য দেখে নিন।","MAYABANDHAN में अभी ये सब्सक्रिप्शन विकल्प उपलब्ध हैं। ऐप में अवधि चुनें और भुगतान से पहले अंतिम राशि जाँच लें।"],
    "1 Month":["১ মাস","1 महीना"],"2 Months":["২ মাস","2 महीने"],"3 Months":["৩ মাস","3 महीने"],"6 Months":["৬ মাস","6 महीने"],"1 Year":["১ বছর","1 साल"],"01 MONTH":["০১ মাস","01 महीना"],"02 MONTHS":["০২ মাস","02 महीने"],"03 MONTHS":["০৩ মাস","03 महीने"],"06 MONTHS":["০৬ মাস","06 महीने"],"BEST DURATION":["সেরা মেয়াদ","सबसे अच्छी अवधि"],"30 days":["৩০ দিন","30 दिन"],"60 days":["৬০ দিন","60 दिन"],"90 days":["৯০ দিন","90 दिन"],"180 days":["১৮০ দিন","180 दिन"],"365 days":["৩৬৫ দিন","365 दिन"],
    "Simple in-app UPI payment":["সহজ ইন-অ্যাপ UPI পেমেন্ট","आसान इन-ऐप UPI भुगतान"],"Select a plan, pay the exact displayed amount using the payment QR, then upload the payment screenshot for verification. If the screenshot cannot be read automatically or needs review, follow the in-app instructions for further assistance.":["একটি প্ল্যান বেছে নিয়ে QR কোডে দেখানো সঠিক পরিমাণ পেমেন্ট করুন, তারপর যাচাইয়ের জন্য পেমেন্টের স্ক্রিনশট আপলোড করুন। স্ক্রিনশট স্বয়ংক্রিয়ভাবে পড়া না গেলে বা পর্যালোচনা দরকার হলে অ্যাপের নির্দেশনা অনুসরণ করুন।","एक प्लान चुनें, QR पर दिखाई गई सही राशि का भुगतान करें और सत्यापन के लिए भुगतान का स्क्रीनशॉट अपलोड करें। स्क्रीनशॉट अपने आप पढ़ा न जा सके या समीक्षा चाहिए, तो ऐप के निर्देशों का पालन करें।"],"View plans in app":["অ্যাপে প্ল্যান দেখুন","ऐप में प्लान देखें"],"Prices and plan availability are based on the current app configuration and may be updated. Always confirm the amount and duration on the in-app subscription screen before paying. A payment screenshot is required by the current in-app flow.":["মূল্য ও প্ল্যানের প্রাপ্যতা অ্যাপের বর্তমান সেটিংস অনুযায়ী এবং পরিবর্তিত হতে পারে। পেমেন্টের আগে অ্যাপের সাবস্ক্রিপশন স্ক্রিনে মূল্য ও মেয়াদ নিশ্চিত করুন। বর্তমান ব্যবস্থায় পেমেন্টের স্ক্রিনশট প্রয়োজন।","कीमत और प्लान की उपलब्धता ऐप की मौजूदा सेटिंग पर आधारित है और बदल सकती है। भुगतान से पहले ऐप में राशि और अवधि की पुष्टि करें। मौजूदा प्रक्रिया में भुगतान का स्क्रीनशॉट ज़रूरी है।"],
    "05 / GET MAYABANDHAN":["০৫ / MAYABANDHAN পান","०५ / MAYABANDHAN पाएँ"],"Your community.":["आपনার কমিউনিটি।","आपका समुदाय।"],"Right on your phone.":["এখন আপনার ফোনেই।","सीधे आपके फ़ोन पर।"],"Open MAYABANDHAN on Android today. The live web app supports an installable PWA experience through Chrome, so you can add it to your home screen.":["আজই Android-এ MAYABANDHAN খুলুন। Chrome-এর মাধ্যমে ওয়েব অ্যাপটি PWA হিসেবে ইনস্টল করে ফোনের হোম স্ক্রিনে রাখতে পারবেন।","आज ही Android पर MAYABANDHAN खोलें। Chrome के ज़रिए वेब ऐप को PWA के रूप में इंस्टॉल करके होम स्क्रीन पर जोड़ सकते हैं।"],"Download Android APK ↓":["Android APK ডাউনলোড করুন ↓","Android APK डाउनलोड करें ↓"],"Open MAYABANDHAN":["MAYABANDHAN খুলুন","MAYABANDHAN खोलें"],"Android install guide ↓":["Android ইনস্টল গাইড ↓","Android इंस्टॉल गाइड ↓"],"ANDROID / INSTALLATION":["ANDROID / ইনস্টলেশন","ANDROID / इंस्टॉलेशन"],"Install the app from your Android phone":["আপনার Android ফোনে অ্যাপ ইনস্টল করুন","अपने Android फ़ोन पर ऐप इंस्टॉल करें"],"Open the official MAYABANDHAN app using the button above in Google Chrome.":["Google Chrome-এ উপরের বোতাম ব্যবহার করে MAYABANDHAN অ্যাপ খুলুন।","Google Chrome में ऊपर दिए बटन से आधिकारिक MAYABANDHAN ऐप खोलें।"],"Choose Install app on the app’s welcome screen, or open Chrome’s ⋮ menu and select Install app / Add to Home screen.":["অ্যাপের স্বাগতম স্ক্রিনে Install app বেছে নিন, অথবা Chrome-এর ⋮ মেনু খুলে Install app / Add to Home screen নির্বাচন করুন।","ऐप की स्वागत स्क्रीन पर Install app चुनें, या Chrome का ⋮ मेनू खोलकर Install app / Add to Home screen चुनें।"],"Wait for installation to finish, then open MAYABANDHAN from your phone’s home screen.":["ইনস্টল সম্পূর্ণ হওয়া পর্যন্ত অপেক্ষা করুন, তারপর ফোনের হোম স্ক্রিন থেকে MAYABANDHAN খুলুন।","इंस्टॉलेशन पूरा होने दें, फिर फ़ोन की होम स्क्रीन से MAYABANDHAN खोलें।"],"Experience":["অভিজ্ঞতা","अनुभव"],"Installable Web App (PWA)":["ইনস্টলযোগ্য ওয়েব অ্যাপ (PWA)","इंस्टॉल होने वाला वेब ऐप (PWA)"],"Languages":["ভাষা","भाषाएँ"],"Bengali · Hindi · English":["বাংলা · হিন্দি · ইংরেজি","বাংলা · हिंदी · English"],"Connection":["সংযোগ","कनेक्शन"],"Internet required":["ইন্টারনেট প্রয়োজন","इंटरनेट ज़रूरी"],"Android wrapper source version":["Android wrapper-এর সোর্স ভার্সন","Android wrapper का सोर्स वर्ज़न"],"Native Android APK":["Native Android APK","Native Android APK"],"Signed release pending verification":["স্বাক্ষরিত রিলিজ যাচাইয়ের অপেক্ষায়","साइन किया हुआ रिलीज़ सत्यापन की प्रतीक्षा में"],"The installed PWA receives hosted app and feature updates automatically when MAYABANDHAN is updated. Native Android wrapper changes require a signed APK update and Android installation approval. The app relies on the hosted MAYABANDHAN service and an internet connection.":["MAYABANDHAN আপডেট হলে ইনস্টল করা PWA স্বয়ংক্রিয়ভাবে অ্যাপ ও ফিচারের আপডেট পায়। Native Android wrapper পরিবর্তনের জন্য স্বাক্ষরিত APK আপডেট এবং Android-এ ইনস্টল করার অনুমতি প্রয়োজন। অ্যাপটি চালাতে ইন্টারনেট দরকার।","MAYABANDHAN अपडेट होने पर इंस्टॉल किया गया PWA अपने आप ऐप और फीचर अपडेट पाता है। Native Android wrapper में बदलाव के लिए साइन किया हुआ APK अपडेट और Android इंस्टॉलेशन की अनुमति चाहिए। ऐप के लिए इंटरनेट आवश्यक है।"],
    "06 / HERE TO HELP":["০৬ / সাহায্যের জন্য","०६ / मदद के लिए"],"Need a hand?":["সাহায্য দরকার?","मदद चाहिए?"],"We're here.":["আমরা আছি।","हम यहाँ हैं।"],"Need help with your account, sign-in, friends, messages, stories, quizzes, referrals, membership or payments? Open the built-in Help & Support center in MAYABANDHAN for prepared answers in Bengali, Hindi and English. If you need more help, the app provides a route to the Telegram Support Team.":["অ্যাকাউন্ট, সাইন-ইন, বন্ধু, মেসেজ, স্টোরি, কুইজ, রেফারেল, মেম্বারশিপ বা পেমেন্টে সাহায্য দরকার? বাংলা, হিন্দি ও ইংরেজিতে প্রস্তুত উত্তর পেতে MAYABANDHAN-এর Help & Support খুলুন। আরও সাহায্যের জন্য অ্যাপে Telegram Support Team-এর সঙ্গে যোগাযোগের ব্যবস্থা রয়েছে।","अकाउंट, साइन-इन, दोस्त, संदेश, स्टोरी, क्विज़, रेफ़रल, मेंबरशिप या भुगतान में मदद चाहिए? বাংলা, हिंदी और English में तैयार जवाबों के लिए MAYABANDHAN का Help & Support खोलें। अधिक सहायता के लिए ऐप में Telegram Support Team से संपर्क का विकल्प है।"],"App & account help":["অ্যাপ ও অ্যাকাউন্ট সহায়তা","ऐप और अकाउंट सहायता"],"Get assistance with sign-in and your account.":["সাইন-ইন ও অ্যাকাউন্টে সহায়তা পান।","साइन-इन और अकाउंट में सहायता पाएँ।"],"Membership questions":["মেম্বারশিপ সংক্রান্ত প্রশ্ন","मेंबरशिप से जुड़े सवाल"],"Check plan details and payment status in-app.":["অ্যাপে প্ল্যানের বিবরণ ও পেমেন্টের অবস্থা দেখুন।","ऐप में प्लान की जानकारी और भुगतान स्थिति देखें।"],"Safety & community":["নিরাপত্তা ও কমিউনিটি","सुरक्षा और समुदाय"],"Use the in-app Help & Support center and follow its contact route for further assistance.":["অ্যাপের Help & Support ব্যবহার করুন এবং আরও সহায়তার জন্য যোগাযোগের নির্দেশনা অনুসরণ করুন।","ऐप के Help & Support का उपयोग करें और आगे की सहायता के लिए संपर्क निर्देशों का पालन करें।"],"Official support contact details will be published here once confirmed.":["নিশ্চিত হলে অফিসিয়াল সাপোর্টের যোগাযোগের তথ্য এখানে প্রকাশ করা হবে।","पुष्टि होने पर आधिकारिक सहायता संपर्क विवरण यहाँ प्रकाशित किए जाएँगे।"],
    "07 / IMPORTANT INFORMATION":["০৭ / গুরুত্বপূর্ণ তথ্য","०७ / महत्वपूर्ण जानकारी"],"Clear, respectful":["স্বচ্ছ ও সম্মানজনক","स्पष्ट और सम्मानजनक"],"community.":["কমিউনিটি।","समुदाय।"],"Privacy Policy":["গোপনীয়তা নীতি","गोपनीयता नीति"],"Your privacy matters. The full policy must explain what information the service collects, how it is used and protected, when it may be shared, how long it is retained and what choices and rights users have.":["আপনার গোপনীয়তা গুরুত্বপূর্ণ। সম্পূর্ণ নীতিতে কোন তথ্য সংগ্রহ করা হয়, কীভাবে ব্যবহার ও সুরক্ষিত রাখা হয়, কখন শেয়ার হতে পারে, কতদিন রাখা হয় এবং ব্যবহারকারীদের কী অধিকার রয়েছে—তা ব্যাখ্যা করতে হবে।","आपकी गोपनीयता महत्वपूर्ण है। पूरी नीति में बताया जाना चाहिए कि कौन-सी जानकारी ली जाती है, उसका उपयोग और सुरक्षा कैसे होती है, कब साझा हो सकती है, कितने समय रखी जाती है और उपयोगकर्ताओं के क्या अधिकार हैं।"],"Policy publication pending":["নীতি প্রকাশের অপেক্ষায়","नीति प्रकाशित होना बाकी है"],"Terms & Conditions":["শর্তাবলি","नियम और शर्तें"],"The terms should clearly describe eligibility, account responsibilities, acceptable community behaviour, available features, memberships, cancellations and how concerns or disputes are handled.":["শর্তাবলিতে যোগ্যতা, অ্যাকাউন্টের দায়িত্ব, গ্রহণযোগ্য কমিউনিটি আচরণ, ফিচার, মেম্বারশিপ, বাতিলকরণ এবং অভিযোগ বা বিরোধের সমাধান স্পষ্টভাবে উল্লেখ থাকা উচিত।","नियमों में पात्रता, अकाउंट की ज़िम्मेदारियाँ, समुदाय में स्वीकार्य व्यवहार, फीचर, मेंबरशिप, रद्द करने और शिकायतों या विवादों के समाधान का स्पष्ट विवरण होना चाहिए।"],"Terms publication pending":["শর্তাবলি প্রকাশের অপেক্ষায়","शर्तें प्रकाशित होना बाकी हैं"],"The notes above are launch placeholders, not complete legal documents. Replace them with reviewed, product-specific policies before making the service publicly available.":["উপরের লেখাগুলো প্রাথমিক placeholder, সম্পূর্ণ আইনি নথি নয়। পরিষেবাটি সবার জন্য চালুর আগে পর্যালোচিত ও পণ্য-নির্দিষ্ট নীতিমালা দিয়ে এগুলো প্রতিস্থাপন করুন।","ऊपर दिए नोट शुरुआती placeholder हैं, पूरे कानूनी दस्तावेज़ नहीं। सेवा सार्वजनिक करने से पहले इन्हें समीक्षा की हुई, उत्पाद-विशिष्ट नीतियों से बदलें।"],
    "Real people. Real connections.":["বাস্তব মানুষ। বাস্তব সম্পর্ক।","असली लोग। सच्चे रिश्ते।"],"A community made to bring people closer.":["মানুষকে আরও কাছে আনতে তৈরি কমিউনিটি।","लोगों को करीब लाने के लिए बना समुदाय।"],"BACK TO TOP ↑":["উপরে ফিরে যান ↑","ऊपर जाएँ ↑"],"Privacy":["গোপনীয়তা","गोपनीयता"],"Terms":["শর্তাবলি","नियम"],"MADE FOR CONNECTION ✦":["সম্পর্ক গড়ার জন্য ✦","जुड़ाव के लिए ✦"],"©":["©","©"],
    "YOUR COMMUNITY":["আপনার কমিউনিটি","आपका समुदाय"],"Moments become":["মুহূর্ত হয়ে ওঠে","पल बन जाते हैं"],"memories.":["স্মৃতি।","यादें।"],"Stories":["স্টোরি","स्टोरी"],"Friends":["বন্ধু","दोस्त"],"Live":["লাইভ","लाइव"],"New connections":["নতুন পরিচয়","नए जुड़ाव"],"Meet people, share a smile":["মানুষের সঙ্গে পরিচিত হন, হাসি ভাগ করুন","लोगों से मिलें, मुस्कान बाँटें"],"Live conversations":["লাইভ কথোপকথন","लाइव बातचीत"],"Be part of the moment":["মুহূর্তের অংশ হন","उस पल का हिस्सा बनें"],"Share your story":["আপনার গল্প শেয়ার করুন","अपनी कहानी साझा करें"],"Your moments, your way":["আপনার মুহূর্ত, আপনার মতো","आपके पल, आपके अंदाज़ में"],"Closer, together":["একসঙ্গে আরও কাছে","साथ मिलकर और करीब"],"Find your people":["আপনার মানুষদের খুঁজুন","अपने लोगों को खोजें"],"Download Android APK ↓":["Android APK ডাউনলোড করুন ↓","Android APK डाउनलोड करें ↓"],
    "The direct APK button will appear automatically after a verified signed Android release is published. Until then, open MAYABANDHAN in Chrome and install the PWA; hosted app updates are delivered automatically.":["যাচাই করা স্বাক্ষরিত Android রিলিজ প্রকাশিত হলে সরাসরি APK ডাউনলোড বোতামটি দেখা যাবে। ততক্ষণ Chrome-এ MAYABANDHAN খুলে PWA ইনস্টল করুন; অ্যাপের অনলাইন আপডেট স্বয়ংক্রিয়ভাবে পাবেন।","सत्यापित साइन किया हुआ Android रिलीज़ प्रकाशित होने पर सीधे APK डाउनलोड बटन दिखाई देगा। तब तक Chrome में MAYABANDHAN खोलकर PWA इंस्टॉल करें; ऐप के ऑनलाइन अपडेट अपने आप मिलेंगे।"],
    "Latest signed Android APK is ready. Web app content and features continue to update automatically from the hosted service.":["সর্বশেষ স্বাক্ষরিত Android APK প্রস্তুত। ওয়েব অ্যাপের কনটেন্ট ও ফিচার হোস্টেড সার্ভিস থেকে স্বয়ংক্রিয়ভাবে আপডেট হতে থাকবে।","नवीनतम साइन किया हुआ Android APK तैयार है। वेब ऐप की सामग्री और फीचर होस्टेड सर्विस से अपने आप अपडेट होते रहेंगे।"],
    "Open MAYABANDHAN in Chrome and install the PWA. Hosted app updates are delivered automatically; a direct APK link appears when a verified signed release is available.":["Chrome-এ MAYABANDHAN খুলে PWA ইনস্টল করুন। অ্যাপের অনলাইন আপডেট স্বয়ংক্রিয়ভাবে পাবেন; যাচাই করা স্বাক্ষরিত রিলিজ প্রকাশিত হলে সরাসরি APK লিংক দেখা যাবে।","Chrome में MAYABANDHAN खोलकर PWA इंस्टॉल करें। ऐप के ऑनलाइन अपडेट अपने आप मिलेंगे; सत्यापित साइन किया हुआ रिलीज़ उपलब्ध होने पर सीधा APK लिंक दिखाई देगा।"],
    "Choose website language":["ওয়েবসাইটের ভাষা বেছে নিন","वेबसाइट की भाषा चुनें"],
    "Discover MAYABANDHAN: a welcoming social community for real friendships, live conversations, stories, status updates and shared experiences.":["MAYABANDHAN-কে জানুন—সত্যিকারের বন্ধুত্ব, লাইভ কথোপকথন, স্টোরি, স্ট্যাটাস আপডেট ও অভিজ্ঞতা ভাগ করে নেওয়ার এক বন্ধুত্বপূর্ণ সামাজিক কমিউনিটি।","MAYABANDHAN को जानें—सच्ची दोस्ती, लाइव बातचीत, स्टोरी, स्टेटस अपडेट और साझा अनुभवों वाला एक स्वागतपूर्ण सोशल समुदाय।"],
    "Meet people, share your moments and enjoy a social space built around real human connection.":["মানুষের সঙ্গে পরিচিত হন, নিজের মুহূর্ত ভাগ করুন এবং বাস্তব মানবিক সম্পর্কের ভিত্তিতে তৈরি সামাজিক পরিসর উপভোগ করুন।","लोगों से मिलें, अपने पल साझा करें और सच्चे मानवीय जुड़ाव पर बने सोशल स्पेस का आनंद लें।"]
  };

  const languageSelect = document.getElementById('site-language');
  if (!languageSelect) return;
  const originalNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    const key = original.trim();
    if (key) originalNodes.push({node, original, key});
  }
  const attrOriginals = [];
  document.querySelectorAll('[aria-label], [title], img[alt]').forEach(el => {
    ['aria-label','title','alt'].forEach(attr => {
      if (el.hasAttribute(attr)) attrOriginals.push({el,attr,value:el.getAttribute(attr)});
    });
  });

  function applyLanguage(lang) {
    const index = lang === 'bn' ? 0 : lang === 'hi' ? 1 : -1;
    originalNodes.forEach(({node, original, key}) => {
      const translated = index >= 0 && translations[key] ? translations[key][index] : key;
      const leading = original.match(/^\s*/)?.[0] || '';
      const trailing = original.match(/\s*$/)?.[0] || '';
      node.nodeValue = leading + translated + trailing;
    });
    document.documentElement.lang = lang;
    const downloadNote = document.getElementById('download-note');
    if (downloadNote) {
      if (!downloadNote.dataset.englishText) downloadNote.dataset.englishText = downloadNote.textContent.trim();
      const noteText = downloadNote.dataset.englishText;
      downloadNote.textContent = index >= 0 && translations[noteText] ? translations[noteText][index] : noteText;
    }
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(meta => {
      if (!meta.dataset.originalContent) meta.dataset.originalContent = meta.content;
      const key = meta.dataset.originalContent;
      meta.content = index >= 0 && translations[key] ? translations[key][index] : key;
    });
    const title = document.querySelector('title');
    if (title) title.textContent = lang === 'bn' ? 'MAYABANDHAN — বাস্তব মানুষ। বাস্তব সম্পর্ক।' : lang === 'hi' ? 'MAYABANDHAN — असली लोग। सच्चे रिश्ते।' : 'MAYABANDHAN — Real People. Real Connections.';
    attrOriginals.forEach(({el,attr,value}) => {
      if (attr === 'aria-label' && value === 'Choose website language') return;
      const mapped = translations[value];
      if (mapped) el.setAttribute(attr, index >= 0 ? mapped[index] : value);
    });
    localStorage.setItem('mayabandhan_site_language', lang);
    languageSelect.value = lang;
  }

  const noteObserver = new MutationObserver(() => {
    const note = document.getElementById('download-note');
    if (!note) return;
    const currentText = note.textContent.trim();
    if (!note.dataset.englishText || (translations[note.dataset.englishText] && currentText !== translations[note.dataset.englishText][0] && currentText !== translations[note.dataset.englishText][1])) {
      note.dataset.englishText = currentText;
    }
    const active = languageSelect.value;
    const languageIndex = active === 'bn' ? 0 : active === 'hi' ? 1 : -1;
    const originalText = note.dataset.englishText;
    if (languageIndex >= 0 && translations[originalText]) {
      const translatedText = translations[originalText][languageIndex];
      if (note.textContent !== translatedText) note.textContent = translatedText;
    }
  });
  const noteElement = document.getElementById('download-note');
  if (noteElement) noteObserver.observe(noteElement, {childList:true,characterData:true,subtree:true});

  const saved = localStorage.getItem('mayabandhan_site_language');
  const initial = ['en','bn','hi'].includes(saved) ? saved : 'en';
  languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));
  applyLanguage(initial);
})();
