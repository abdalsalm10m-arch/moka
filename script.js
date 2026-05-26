// ========== بنك الأسئلة حسب الأقسام ==========
const questionsData = {
    libya: [
        {
            question: "ما اسم أول صحيفة ليبية صدرت على الإطلاق؟",
            answers: [
                { text: "الفجر الجديد", correct: false },
                { text: "طرابلس الغرب", correct: true },
                { text: "الرائد", correct: false },
                { text: "الوطن", correct: false }
            ],
            explanation: "صدرت صحيفة 'طرابلس الغرب' عام 1866م في العهد العثماني، وكانت تصدر بالتركية والعربية."
        },
        {
            question: "في أي عام بدأ البث الإذاعي الرسمي في ليبيا؟",
            answers: [
                { text: "1945", correct: false },
                { text: "1954", correct: true },
                { text: "1960", correct: false },
                { text: "1951", correct: false }
            ],
            explanation: "بدأ البث الإذاعي الليبي رسمياً عام 1954 من طرابلس."
        },
        {
            question: "ما اسم وكالة الأنباء الليبية الرسمية؟",
            answers: [
                { text: "ليبيا الآن", correct: false },
                { text: "وال", correct: true },
                { text: "أخبار ليبيا", correct: false },
                { text: "ليبيا برس", correct: false }
            ],
            explanation: "وكالة الأنباء الليبية (وال) تأسست عام 1964."
        },
        {
            question: "ما اسم أول قناة تلفزيونية ليبية؟",
            answers: [
                { text: "ليبيا الفضائية", correct: false },
                { text: "القناة الليبية", correct: true },
                { text: "تلفزيون طرابلس", correct: false },
                { text: "قناة ليبيا", correct: false }
            ],
            explanation: "انطلق التلفزيون الليبي بقناته الوحيدة 'القناة الليبية' عام 1968."
        },
        {
            question: "من هو الإعلامي الليبي الذي أطلق أول إذاعة خاصة",
            answers: [
                { text: "محمود المصراتي", correct: false },
                { text: "جمعة الفاخري", correct: true },
                { text: "محمد القمودي", correct: false },
                { text: "عبد الرزاق العرادي", correct: false }
            ],
            explanation: " الإعلامي جمعة الفاخري أسس إذاعة 'صوت ليبيا الحرة ."
        }
    ],

    arab: [
        {
            question: "ما هي أول صحيفة عربية صدرت على الإطلاق؟",
            answers: [
                { text: "الأهرام المصرية", correct: false },
                { text: "الوقائع المصرية", correct: true },
                { text: "الحياة اللبنانية", correct: false },
                { text: "الشرق الأوسط", correct: false }
            ],
            explanation: "صدرت 'الوقائع المصرية' عام 1828م في عهد محمد علي باشا."
        },
        {
            question: "من هو الإعلامي العربي الوحيد الذي قابل الرئيس جون كينيدي؟",
            answers: [
                { text: "غسان تويني", correct: false },
                { text: "محمد حسنين هيكل", correct: true },
                { text: "طلال سلمان", correct: false },
                { text: "سليم اللوزي", correct: false }
            ],
            explanation: "هيكل أجرى المقابلة عام 1962 وتحدث فيها كينيدي عن سحب الصواريخ من تركيا."
        },
        {
            question: "ما اسم أطول برنامج إذاعي عربي؟",
            answers: [
                { text: "دنيا الهوى", correct: false },
                { text: "همسة عتاب", correct: true },
                { text: "طريق السلامة", correct: false },
                { text: "همسة في أذنك", correct: false }
            ],
            explanation: "برنامج 'همسة عتاب' استمر لأكثر من 50 عاماً في إذاعة الشرق الأوسط."
        },
        {
            question: "ما اسم أول مجلة عربية متخصصة في الإعلام؟",
            answers: [
                { text: "الإعلام والعصر", correct: false },
                { text: "حوار", correct: true },
                { text: "البث العربي", correct: false },
                { text: "الفكر الإعلامي", correct: false }
            ],
            explanation: "مجلة 'حوار' صدرت في بيروت أواخر الستينيات."
        }
    ],

    world: [
        {
            question: "في أي عام ظهر أول إعلان تلفزيوني في العالم؟",
            answers: [
                { text: "1925", correct: false },
                { text: "1941", correct: true },
                { text: "1955", correct: false },
                { text: "1930", correct: false }
            ],
            explanation: "أول إعلان تلفزيوني كان لساعات 'بولوفا' عام 1941 وكلف 9 دولارات فقط!"
        },
        {
            question: "في أي بلد تم اختراع أول كاميرا تصوير سينمائي؟",
            answers: [
                { text: "أمريكا", correct: false },
                { text: "فرنسا", correct: true },
                { text: "ألمانيا", correct: false },
                { text: "بريطانيا", correct: false }
            ],
            explanation: "الأخوان لوميير في فرنسا اخترعا 'السينماتوغراف' عام 1895."
        },
        {
            question: "ما هي أقدم وكالة أنباء لا تزال تعمل؟",
            answers: [
                { text: "رويترز", correct: false },
                { text: "فرانس برس", correct: true },
                { text: "أسوشيتد برس", correct: false },
                { text: "تاس الروسية", correct: false }
            ],
            explanation: "وكالة فرانس برس (AFP) تأسست عام 1835 تحت اسم 'هافاس'."
        },
        {
            question: "كم يبلغ طول أطول فيلم وثائقي في التاريخ؟",
            answers: [
                { text: "120 ساعة", correct: false },
                { text: "720 ساعة", correct: true },
                { text: "360 ساعة", correct: false },
                { text: "24 ساعة", correct: false }
            ],
            explanation: "فيلم 'Logistics' السويدي مدته 720 ساعة (30 يوماً)."
        }
    ]
};

// ========== متغيرات عامة ==========
let currentQuestions = [];
let currentQuestionIndex = 0;
let userScore = 0;
let currentCategory = '';
let timerInterval = null;
let timeLeft = 30;

// ========== بداية التطبيق ==========
window.onload = function() {
    // التأكد من وجود العناصر
    console.log("تم تحميل الصفحة");
};

// ========== دوال الأقسام ==========
function startQuiz(category) {
    console.log("بدء الاختبار: " + category);
    currentCategory = category;
    
    // نجمع الأسئلة حسب القسم
    if (category === 'all') {
        currentQuestions = [
            ...questionsData.libya,
            ...questionsData.arab,
            ...questionsData.world
        ];
    } else {
        currentQuestions = [...questionsData[category]];
    }
    
    // خلط الأسئلة
    currentQuestions = shuffleArray(currentQuestions);
    
    // إعادة تعيين
    currentQuestionIndex = 0;
    userScore = 0;
    
    // إخفاء وإظهار الشاشات
    document.getElementById('splashScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    document.getElementById('resultScreen').style.display = 'none';
    
    // تحديث اسم القسم
    const categoryNames = {
        libya: 'LY إعلام ليبي',
        arab: '🌍 إعلام عربي',
        world: '🌎 إعلام عالمي',
        all: '🎯 جميع الأسئلة'
    };
    document.getElementById('categoryBadge').textContent = categoryNames[category];
    
    // تحديث النتيجة
    document.getElementById('score').textContent = '0';
    
    // إظهار أول سؤال
    showQuestion();
}

function goHome() {
    clearInterval(timerInterval);
    document.getElementById('splashScreen').style.display = 'block';
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'none';
}

function retryQuiz() {
    startQuiz(currentCategory);
}

// ========== دالة عرض السؤال ==========
function showQuestion() {
    // إعادة المؤقت
    clearInterval(timerInterval);
    timeLeft = 30;
    document.getElementById('timerText').textContent = timeLeft;
    document.getElementById('timerCircle').classList.remove('warning');
    
    // إخفاء زر التالي والشرح
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('explanation').style.display = 'none';
    
    // تحديث العداد
    document.getElementById('questionCounter').textContent = 'سؤال ' + (currentQuestionIndex + 1) + ' من ' + currentQuestions.length;
    
    // تحديث شريط التقدم
    const progress = (currentQuestionIndex / currentQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // عرض السؤال
    const question = currentQuestions[currentQuestionIndex];
    document.getElementById('question-text').textContent = question.question;
    
    // إنشاء أزرار الإجابات
    const answerBtns = document.getElementById('answer-buttons');
    answerBtns.innerHTML = '';
    const shuffledAnswers = shuffleArray([...question.answers]);
    
    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.onclick = function() {
            selectAnswer(answer, question);
        };
        answerBtns.appendChild(button);
    });
    
    // بدء المؤقت
    startTimer();
}

// ========== المؤقت الزمني ==========
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timerText').textContent = timeLeft;
        
        // تحذير عندما يتبقى 10 ثواني
        if (timeLeft <= 10) {
            document.getElementById('timerCircle').classList.add('warning');
        }
        
        // انتهى الوقت
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeOut();
        }
    }, 1000);
}

function timeOut() {
    // تعطيل الأزرار
    const answerBtns = document.getElementById('answer-buttons');
    const buttons = answerBtns.querySelectorAll('button');
    buttons.forEach(btn => btn.disabled = true);
    
    // تحديد الإجابة الصحيحة
    const question = currentQuestions[currentQuestionIndex];
    const correctAnswer = question.answers.find(a => a.correct);
    
    buttons.forEach(btn => {
        if (btn.textContent === correctAnswer.text) {
            btn.classList.add('correct');
        }
    });
    
    // إظهار الشرح
    const explanationEl = document.getElementById('explanation');
    explanationEl.textContent = '⏰ انتهى الوقت! ' + question.explanation;
    explanationEl.style.display = 'block';
    
    // إظهار زر التالي
    document.getElementById('next-btn').style.display = 'block';
}

// ========== اختيار الإجابة ==========
function selectAnswer(selectedAnswer, question) {
    clearInterval(timerInterval);
    
    // تعطيل الأزرار
    const answerBtns = document.getElementById('answer-buttons');
    const buttons = answerBtns.querySelectorAll('button');
    buttons.forEach(btn => btn.disabled = true);
    
    // تحديد الإجابة الصحيحة
    const correctAnswer = question.answers.find(a => a.correct);
    
    // تلوين الأزرار
    buttons.forEach(btn => {
        if (btn.textContent === correctAnswer.text) {
            btn.classList.add('correct');
        }
        if (btn.textContent === selectedAnswer.text && !selectedAnswer.correct) {
            btn.classList.add('wrong');
        }
    });
    
    // تحديث النتيجة
    if (selectedAnswer.correct) {
        userScore++;
        document.getElementById('score').textContent = userScore;
    }
    
    // إظهار الشرح
    const explanationEl = document.getElementById('explanation');
    const emoji = selectedAnswer.correct ? '✅ صحيح! ' : '❌ خطأ! ';
    explanationEl.textContent = emoji + question.explanation;
    explanationEl.style.display = 'block';
    
    // إظهار زر التالي
    document.getElementById('next-btn').style.display = 'block';
}

// ========== زر التالي ==========
document.getElementById('next-btn').addEventListener('click', () => {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// ========== شاشة النتيجة ==========
function showResult() {
    clearInterval(timerInterval);
    
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    
    const percentage = Math.round((userScore / currentQuestions.length) * 100);
    document.getElementById('resultScore').textContent = userScore + ' / ' + currentQuestions.length;
    
    let emoji, title, message;
    
    if (percentage >= 90) {
        emoji = '😏';
        title = 'اسئلة تافهة';
        
    } else if (percentage >= 70) {
        emoji = '🌟';
        title = 'خوذ نجمة';
        
    } else if (percentage >= 50) {
        emoji = '🙂';
        title ='المهم نجحت';
        
    } else {
        
        title = 'فاشل خزي';
    
    }
    
    document.getElementById('resultEmoji').textContent = emoji;
    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultMessage').textContent = message;
}

// ========== دالة الخلط ==========
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}