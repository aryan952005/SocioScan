const mongoose = require('mongoose');
require('dotenv').config();
const Post = require('./models/Post');

const samplePosts = [
    // --- CRITICAL (Severity Score: 4) ---
    {
        originalText: "URGENT! A huge gas leak occurred near Central Mall. People are fainting on the street. Please send medical teams and disaster management immediately!",
        cleanedText: "urgent huge gas leak occurred near central mall people fainting street please send medical teams disaster management immediately",
        tokens: ["urgent", "huge", "gas", "leak", "occurred", "near", "central", "mall", "people", "fainting", "street", "please", "send", "medical", "teams", "disaster", "management", "immediately"],
        source: "twitter",
        uploaderName: "Rahul Sharma",
        uploaderLocation: "Delhi, India",
        postUrl: "https://twitter.com/rahuls/status/178294821",
        primaryTopic: "Emergency / Disaster",
        topicConfidence: 0.98,
        emotions: { anger: 0.1, fear: 0.95, sadness: 0.4, despair: 0.9, disgust: 0.1, joy: 0.0, surprise: 0.8, neutral: 0.0 },
        dominantEmotion: "fear",
        dominantEmotionScore: 0.95,
        volatilityFlag: true,
        isHyperbole: false,
        hasEmergencyEntity: true,
        hasSpecificTarget: true,
        detectedEntities: ["Central Mall", "disaster management"],
        severityLevel: "Critical",
        severityScore: 4,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 2
    },
    {
        originalText: "I can't deal with this pain anymore. Life has no meaning. I am sitting alone in my room and I just want everything to end tonight. Goodbye everyone.",
        cleanedText: "cant deal pain anymore life meaning sitting alone room just want everything end tonight goodbye everyone",
        tokens: ["cant", "deal", "pain", "anymore", "life", "meaning", "sitting", "alone", "room", "just", "want", "everything", "end", "tonight", "goodbye", "everyone"],
        source: "reddit",
        uploaderName: "AnonymousUser99",
        uploaderLocation: "Mumbai, India",
        postUrl: "https://reddit.com/r/help/comments/89127a",
        primaryTopic: "Self-Harm / Depression",
        topicConfidence: 0.99,
        emotions: { anger: 0.0, fear: 0.3, sadness: 0.98, despair: 0.99, disgust: 0.0, joy: 0.0, surprise: 0.1, neutral: 0.0 },
        dominantEmotion: "despair",
        dominantEmotionScore: 0.99,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: [],
        severityLevel: "Critical",
        severityScore: 4,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 4
    },
    {
        originalText: "FLASH FLOOD warning in Sector 4! The local river has breached its banks and water is rapidly filling ground floors of houses. Many elderly residents are trapped!",
        cleanedText: "flash flood warning sector local river breached banks water rapidly filling ground floors houses many elderly residents trapped",
        tokens: ["flash", "flood", "warning", "sector", "local", "river", "breached", "banks", "water", "rapidly", "filling", "ground", "floors", "houses", "many", "elderly", "residents", "trapped"],
        source: "facebook",
        uploaderName: "Priya Nair",
        uploaderLocation: "Kerala, India",
        postUrl: "https://facebook.com/priyanair/posts/4829",
        primaryTopic: "Emergency / Disaster",
        topicConfidence: 0.97,
        emotions: { anger: 0.1, fear: 0.92, sadness: 0.6, despair: 0.8, disgust: 0.0, joy: 0.0, surprise: 0.7, neutral: 0.0 },
        dominantEmotion: "fear",
        dominantEmotionScore: 0.92,
        volatilityFlag: true,
        isHyperbole: false,
        hasEmergencyEntity: true,
        hasSpecificTarget: true,
        detectedEntities: ["Sector 4", "river"],
        severityLevel: "Critical",
        severityScore: 4,
        analysisMethod: "nlp",
        isResolved: true,
        reviewedByAdmin: true,
        adminNotes: "Disaster response team was dispatched and residents evacuated safely.",
        hoursAgo: 12
    },
    {
        originalText: "Active shooting heard near the subway station on 5th avenue. Multiple gunmen seen running inside. Stay away from the area, barricading myself in a shop!",
        cleanedText: "active shooting heard near subway station 5th avenue multiple gunmen seen running inside stay away area barricading myself shop",
        tokens: ["active", "shooting", "heard", "near", "subway", "station", "5th", "avenue", "multiple", "gunmen", "seen", "running", "inside", "stay", "away", "area", "barricading", "myself", "shop"],
        source: "twitter",
        uploaderName: "John Doe",
        uploaderLocation: "New York, USA",
        postUrl: "https://twitter.com/johndoe/status/98716",
        primaryTopic: "Crime / Violence",
        topicConfidence: 0.99,
        emotions: { anger: 0.3, fear: 0.98, sadness: 0.5, despair: 0.7, disgust: 0.2, joy: 0.0, surprise: 0.9, neutral: 0.0 },
        dominantEmotion: "fear",
        dominantEmotionScore: 0.98,
        volatilityFlag: true,
        isHyperbole: false,
        hasEmergencyEntity: true,
        hasSpecificTarget: true,
        detectedEntities: ["subway station", "5th avenue"],
        severityLevel: "Critical",
        severityScore: 4,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 1
    },

    // --- HIGH (Severity Score: 3) ---
    {
        originalText: "A group of guys has been tailing school girls and passing obscene comments near the main gate of St. Mary's School. Police needs to patrol this area immediately before something bad happens!",
        cleanedText: "group guys tailing school girls passing obscene comments near main gate st marys school police needs patrol area immediately before something bad happens",
        tokens: ["group", "guys", "tailing", "school", "girls", "passing", "obscene", "comments", "near", "main", "gate", "st", "marys", "school", "police", "needs", "patrol", "area", "immediately"],
        source: "instagram",
        uploaderName: "Ananya Sen",
        uploaderLocation: "Kolkata, India",
        postUrl: "https://instagram.com/p/C98213",
        primaryTopic: "Cyberbullying / Harassment",
        topicConfidence: 0.94,
        emotions: { anger: 0.9, fear: 0.7, sadness: 0.4, despair: 0.3, disgust: 0.8, joy: 0.0, surprise: 0.3, neutral: 0.0 },
        dominantEmotion: "anger",
        dominantEmotionScore: 0.9,
        volatilityFlag: true,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: true,
        detectedEntities: ["St. Mary's School", "police"],
        severityLevel: "High",
        severityScore: 3,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 3
    },
    {
        originalText: "Extremely frustrated with the constant robbery in our neighborhood. Last night, two masked men broke into a house in Block C. The local security is a joke!",
        cleanedText: "extremely frustrated constant robbery neighborhood last night two masked men broke house block c local security joke",
        tokens: ["extremely", "frustrated", "constant", "robbery", "neighborhood", "last", "night", "two", "masked", "men", "broke", "house", "block", "c", "local", "security", "joke"],
        source: "facebook",
        uploaderName: "Vikram Mehta",
        uploaderLocation: "Bangalore, India",
        postUrl: "https://facebook.com/vikram/posts/8291",
        primaryTopic: "Crime / Violence",
        topicConfidence: 0.92,
        emotions: { anger: 0.94, fear: 0.5, sadness: 0.3, despair: 0.2, disgust: 0.7, joy: 0.0, surprise: 0.2, neutral: 0.0 },
        dominantEmotion: "anger",
        dominantEmotionScore: 0.94,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["Block C"],
        severityLevel: "High",
        severityScore: 3,
        analysisMethod: "nlp",
        isResolved: true,
        reviewedByAdmin: true,
        adminNotes: "Notified local precinct to increase patrolling in Block C.",
        hoursAgo: 16
    },
    {
        originalText: "I am feeling so hopeless. Failed my university exams again and my family is shouting at me. I feel like I'm a burden to everyone and it's better if I just disappear.",
        cleanedText: "feeling hopeless failed university exams again family shouting feel like burden everyone better just disappear",
        tokens: ["feeling", "hopeless", "failed", "university", "exams", "again", "family", "shouting", "feel", "like", "burden", "everyone", "better", "just", "disappear"],
        source: "reddit",
        uploaderName: "LostSoul88",
        uploaderLocation: "Pune, India",
        postUrl: "https://reddit.com/r/mentalhealth/9281a",
        primaryTopic: "Self-Harm / Depression",
        topicConfidence: 0.95,
        emotions: { anger: 0.1, fear: 0.4, sadness: 0.95, despair: 0.92, disgust: 0.1, joy: 0.0, surprise: 0.1, neutral: 0.0 },
        dominantEmotion: "sadness",
        dominantEmotionScore: 0.95,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: [],
        severityLevel: "High",
        severityScore: 3,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 6
    },
    {
        originalText: "Massive pileup accident on Highway 101. Over 5 cars crashed due to heavy fog. Ambulances are on their way but traffic is completely blocked. Avoid this route!",
        cleanedText: "massive pileup accident highway 101 over 5 cars crashed due heavy fog ambulances way traffic completely blocked avoid route",
        tokens: ["massive", "pileup", "accident", "highway", "101", "over", "5", "cars", "crashed", "due", "heavy", "fog", "ambulances", "way", "traffic", "completely", "blocked", "avoid", "route"],
        source: "twitter",
        uploaderName: "TrafficAlerts_IN",
        uploaderLocation: "Mumbai, India",
        postUrl: "https://twitter.com/trafficalerts/status/1928",
        primaryTopic: "Emergency / Disaster",
        topicConfidence: 0.96,
        emotions: { anger: 0.2, fear: 0.8, sadness: 0.5, despair: 0.4, disgust: 0.1, joy: 0.0, surprise: 0.7, neutral: 0.1 },
        dominantEmotion: "fear",
        dominantEmotionScore: 0.8,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: true,
        hasSpecificTarget: false,
        detectedEntities: ["Highway 101", "Ambulances"],
        severityLevel: "High",
        severityScore: 3,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 8
    },

    // --- MEDIUM (Severity Score: 2) ---
    {
        originalText: "The main water pipe in Green Glen Layout burst this morning. Thousands of gallons of clean drinking water are flooding the roads while our taps are dry. Please repair it quickly!",
        cleanedText: "main water pipe green glen layout burst morning thousands gallons clean drinking water flooding roads while taps dry please repair quickly",
        tokens: ["main", "water", "pipe", "green", "glen", "layout", "burst", "morning", "thousands", "gallons", "clean", "drinking", "water", "flooding", "roads", "while", "taps", "dry", "please"],
        source: "twitter",
        uploaderName: "Rohan Das",
        uploaderLocation: "Bangalore, India",
        postUrl: "https://twitter.com/rohand/status/72911",
        primaryTopic: "Civic Issue",
        topicConfidence: 0.98,
        emotions: { anger: 0.6, fear: 0.1, sadness: 0.4, despair: 0.2, disgust: 0.5, joy: 0.0, surprise: 0.3, neutral: 0.1 },
        dominantEmotion: "anger",
        dominantEmotionScore: 0.6,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["Green Glen Layout"],
        severityLevel: "Medium",
        severityScore: 2,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 5
    },
    {
        originalText: "Streetlights on Park Street have been out for the past two weeks. It gets pitch black after 7 PM, making it extremely unsafe for pedestrians, especially women. Please look into this.",
        cleanedText: "streetlights park street out past two weeks gets pitch black 7 pm making extremely unsafe pedestrians especially women please look into",
        tokens: ["streetlights", "park", "street", "out", "past", "two", "weeks", "gets", "pitch", "black", "7", "pm", "making", "extremely", "unsafe", "pedestrians", "especially", "women", "please"],
        source: "facebook",
        uploaderName: "Sonia Sen",
        uploaderLocation: "Kolkata, India",
        postUrl: "https://facebook.com/sonias/posts/9211",
        primaryTopic: "Civic Issue",
        topicConfidence: 0.95,
        emotions: { anger: 0.7, fear: 0.6, sadness: 0.3, despair: 0.2, disgust: 0.4, joy: 0.0, surprise: 0.1, neutral: 0.1 },
        dominantEmotion: "anger",
        dominantEmotionScore: 0.7,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["Park Street"],
        severityLevel: "Medium",
        severityScore: 2,
        analysisMethod: "nlp",
        isResolved: true,
        reviewedByAdmin: true,
        adminNotes: "Civic authorities fixed the electric junction box. Streetlights are working now.",
        hoursAgo: 18
    },
    {
        originalText: "This user on Twitter keeps spamming my photos and calling me horrible names. I've blocked them thrice but they make new accounts. I feel so harassed and stressed out.",
        cleanedText: "user twitter keeps spamming photos calling horrible names blocked thrice make new accounts feel harassed stressed out",
        tokens: ["user", "twitter", "keeps", "spamming", "photos", "calling", "horrible", "names", "blocked", "thrice", "make", "new", "accounts", "feel", "harassed", "stressed", "out"],
        source: "twitter",
        uploaderName: "Riya Verma",
        uploaderLocation: "Delhi, India",
        postUrl: "https://twitter.com/riyav/status/82916",
        primaryTopic: "Cyberbullying / Harassment",
        topicConfidence: 0.96,
        emotions: { anger: 0.5, fear: 0.5, sadness: 0.8, despair: 0.6, disgust: 0.7, joy: 0.0, surprise: 0.2, neutral: 0.0 },
        dominantEmotion: "sadness",
        dominantEmotionScore: 0.8,
        volatilityFlag: true,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: true,
        detectedEntities: ["Twitter"],
        severityLevel: "Medium",
        severityScore: 2,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 7
    },
    {
        originalText: "Massive open garbage dump near our society is breeding mosquitoes. With dengue cases rising, the municipality should take action and clear this heap.",
        cleanedText: "massive open garbage dump near society breeding mosquitoes dengue cases rising municipality should take action clear heap",
        tokens: ["massive", "open", "garbage", "dump", "near", "society", "breeding", "mosquitoes", "dengue", "cases", "rising", "municipality", "should", "take", "action", "clear", "heap"],
        source: "instagram",
        uploaderName: "Amit Patel",
        uploaderLocation: "Ahmedabad, India",
        postUrl: "https://instagram.com/p/A9128",
        primaryTopic: "Civic Issue",
        topicConfidence: 0.97,
        emotions: { anger: 0.5, fear: 0.3, sadness: 0.3, despair: 0.2, disgust: 0.9, joy: 0.0, surprise: 0.1, neutral: 0.1 },
        dominantEmotion: "disgust",
        dominantEmotionScore: 0.9,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["municipality"],
        severityLevel: "Medium",
        severityScore: 2,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 10
    },
    {
        originalText: "Stray cattle roaming freely on the busy link road, causing heavy traffic blocks and near-miss accidents daily. The local corporation needs a cattle shelter.",
        cleanedText: "stray cattle roaming freely busy link road causing heavy traffic blocks near miss accidents daily local corporation needs cattle shelter",
        tokens: ["stray", "cattle", "roaming", "freely", "busy", "link", "road", "causing", "heavy", "traffic", "blocks", "near", "miss", "accidents", "daily", "local", "corporation", "needs"],
        source: "twitter",
        uploaderName: "Ganesh Hegde",
        uploaderLocation: "Pune, India",
        postUrl: "https://twitter.com/ghegde/status/2981",
        primaryTopic: "Civic Issue",
        topicConfidence: 0.92,
        emotions: { anger: 0.6, fear: 0.4, sadness: 0.2, despair: 0.1, disgust: 0.5, joy: 0.0, surprise: 0.2, neutral: 0.2 },
        dominantEmotion: "anger",
        dominantEmotionScore: 0.6,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["link road"],
        severityLevel: "Medium",
        severityScore: 2,
        analysisMethod: "nlp",
        isResolved: true,
        reviewedByAdmin: true,
        adminNotes: "Local animal shelter caught and relocated stray cattle to safety.",
        hoursAgo: 20
    },

    // --- LOW (Severity Score: 1) ---
    {
        originalText: "The new public park benches are very uncomfortable. They made them out of cheap concrete instead of wood. Hope they change them.",
        cleanedText: "new public park benches very uncomfortable made them out cheap concrete instead wood hope change them",
        tokens: ["new", "public", "park", "benches", "very", "uncomfortable", "made", "them", "out", "cheap", "concrete", "instead", "wood", "hope", "change", "them"],
        source: "twitter",
        uploaderName: "Karan Gupta",
        uploaderLocation: "Chandigarh, India",
        postUrl: "https://twitter.com/kgupta/status/8191",
        primaryTopic: "General Complaint",
        topicConfidence: 0.95,
        emotions: { anger: 0.3, fear: 0.0, sadness: 0.2, despair: 0.1, disgust: 0.4, joy: 0.0, surprise: 0.1, neutral: 0.6 },
        dominantEmotion: "neutral",
        dominantEmotionScore: 0.6,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["public park"],
        severityLevel: "Low",
        severityScore: 1,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 9
    },
    {
        originalText: "Tried to renew my library membership online today and the website kept showing loading error. Had to go in person. Quite annoying.",
        cleanedText: "tried renew library membership online today website kept showing loading error had go person quite annoying",
        tokens: ["tried", "renew", "library", "membership", "online", "today", "website", "kept", "showing", "loading", "error", "had", "go", "person", "quite", "annoying"],
        source: "reddit",
        uploaderName: "BookWorm92",
        uploaderLocation: "Chennai, India",
        postUrl: "https://reddit.com/r/chennai/82918",
        primaryTopic: "General Complaint",
        topicConfidence: 0.94,
        emotions: { anger: 0.4, fear: 0.0, sadness: 0.1, despair: 0.0, disgust: 0.3, joy: 0.0, surprise: 0.1, neutral: 0.7 },
        dominantEmotion: "neutral",
        dominantEmotionScore: 0.7,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["library"],
        severityLevel: "Low",
        severityScore: 1,
        analysisMethod: "nlp",
        isResolved: true,
        reviewedByAdmin: true,
        adminNotes: "Resolved website issues reported to IT team.",
        hoursAgo: 22
    },
    {
        originalText: "Too much traffic on the service road near the outer ring road this afternoon. Looks like some minor construction is going on.",
        cleanedText: "too much traffic service road near outer ring road afternoon looks like minor construction going",
        tokens: ["too", "much", "traffic", "service", "road", "near", "outer", "ring", "road", "afternoon", "looks", "like", "minor", "construction", "going"],
        source: "facebook",
        uploaderName: "Sandeep Rao",
        uploaderLocation: "Hyderabad, India",
        postUrl: "https://facebook.com/sandeep/posts/1029",
        primaryTopic: "General Complaint",
        topicConfidence: 0.91,
        emotions: { anger: 0.3, fear: 0.0, sadness: 0.1, despair: 0.0, disgust: 0.2, joy: 0.0, surprise: 0.1, neutral: 0.8 },
        dominantEmotion: "neutral",
        dominantEmotionScore: 0.8,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["outer ring road"],
        severityLevel: "Low",
        severityScore: 1,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 11
    },
    {
        originalText: "I don't understand why the metro station ticket machines don't accept newer coins. It slows down the queue. Hope they update the machines.",
        cleanedText: "dont understand why metro station ticket machines dont accept newer coins slows down queue hope update machines",
        tokens: ["dont", "understand", "why", "metro", "station", "ticket", "machines", "dont", "accept", "newer", "coins", "slows", "down", "queue", "hope", "update"],
        source: "twitter",
        uploaderName: "Mohit Jain",
        uploaderLocation: "Delhi, India",
        postUrl: "https://twitter.com/mohitj/status/1829",
        primaryTopic: "General Complaint",
        topicConfidence: 0.93,
        emotions: { anger: 0.4, fear: 0.0, sadness: 0.1, despair: 0.0, disgust: 0.3, joy: 0.0, surprise: 0.1, neutral: 0.7 },
        dominantEmotion: "neutral",
        dominantEmotionScore: 0.7,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["metro station"],
        severityLevel: "Low",
        severityScore: 1,
        analysisMethod: "nlp",
        isResolved: false,
        hoursAgo: 14
    },
    {
        originalText: "The local community park has a broken swing. Kids are still trying to play on it, which might be slightly unsafe. Could we get it fixed?",
        cleanedText: "local community park broken swing kids still trying play might slightly unsafe could get fixed",
        tokens: ["local", "community", "park", "broken", "swing", "kids", "still", "trying", "play", "might", "slightly", "unsafe", "could", "get", "fixed"],
        source: "instagram",
        uploaderName: "Pooja Hegde",
        uploaderLocation: "Mumbai, India",
        postUrl: "https://instagram.com/p/D9218",
        primaryTopic: "Civic Issue",
        topicConfidence: 0.89,
        emotions: { anger: 0.2, fear: 0.2, sadness: 0.2, despair: 0.1, disgust: 0.1, joy: 0.0, surprise: 0.1, neutral: 0.7 },
        dominantEmotion: "neutral",
        dominantEmotionScore: 0.7,
        volatilityFlag: false,
        isHyperbole: false,
        hasEmergencyEntity: false,
        hasSpecificTarget: false,
        detectedEntities: ["community park"],
        severityLevel: "Low",
        severityScore: 1,
        analysisMethod: "nlp",
        isResolved: true,
        reviewedByAdmin: true,
        adminNotes: "Replaced broken swing in the park.",
        hoursAgo: 24
    }
];

// Let's add extra variations to make sure we have exactly 30+ posts.
// We can auto-generate additional items by copying and modifying sample posts with different timestamps, sources, and states.
const extraPosts = [];
for (let i = 0; i < 15; i++) {
    const base = samplePosts[i % samplePosts.length];
    const hours = (i * 1.5 + 0.5) % 24; // spread nicely across last 24h
    const sourceList = ["twitter", "reddit", "facebook", "instagram", "dataset_upload", "manual_upload"];
    const locList = ["Mumbai, India", "Delhi, India", "Chennai, India", "Kolkata, India", "Bangalore, India", "Pune, India"];
    const nameList = ["Rajesh Kumar", "Meera Sen", "Vikram Rathore", "Kavitha Reddy", "Arjun Singh", "Sneha Patil"];
    
    // Slight modifications
    const isResolved = i % 3 === 0;
    const reviewedByAdmin = isResolved || i % 4 === 0;
    const adminNotes = isResolved ? "Checked and marked as resolved by admin." : (reviewedByAdmin ? "Under review." : undefined);
    
    extraPosts.push({
        ...base,
        _id: undefined, // let mongoose generate
        originalText: `${base.originalText} (Update #${i + 1})`,
        source: sourceList[i % sourceList.length],
        uploaderName: nameList[i % nameList.length],
        uploaderLocation: locList[i % locList.length],
        postUrl: base.postUrl ? `${base.postUrl}_update_${i}` : undefined,
        isResolved,
        reviewedByAdmin,
        adminNotes,
        hoursAgo: hours
    });
}

const allSeededPosts = [...samplePosts, ...extraPosts].map(p => {
    // calculate createdAt based on hoursAgo
    const createdAt = new Date(Date.now() - p.hoursAgo * 60 * 60 * 1000);
    const updatedAt = new Date(createdAt.getTime() + 10 * 60 * 1000); // 10 mins later
    
    const postObj = { ...p };
    delete postObj.hoursAgo;
    
    return {
        ...postObj,
        createdAt,
        updatedAt
    };
});

const seedPosts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected');

        // Delete existing posts to prevent duplication and ensure clean, balanced stats
        console.log('🧹 Clearing existing posts...');
        await Post.deleteMany({});
        console.log('✅ Existing posts cleared.');

        // Insert new dummy posts
        console.log(`🌱 Seeding ${allSeededPosts.length} posts...`);
        await Post.insertMany(allSeededPosts);
        console.log('🎉 Seeded successfully!');

        // Log count summary
        const counts = await Post.aggregate([
            { $group: { _id: '$severityLevel', count: { $sum: 1 } } }
        ]);
        console.log('\n📊 Severity Distribution Seeded:');
        counts.forEach(c => {
            console.log(`  - ${c._id}: ${c.count} posts`);
        });

        const topics = await Post.aggregate([
            { $group: { _id: '$primaryTopic', count: { $sum: 1 } } }
        ]);
        console.log('\n🗂️ Topic Distribution Seeded:');
        topics.forEach(t => {
            console.log(`  - ${t._id || 'Unknown'}: ${t.count} posts`);
        });

        process.exit(0);
    } catch (err) {
        console.error('❌ Error seeding posts:', err.message);
        process.exit(1);
    }
};

seedPosts();
