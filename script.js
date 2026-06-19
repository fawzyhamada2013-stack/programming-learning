// ذاكرة تقدم وتصنيف بيانات المستخدم في المنصة
let user = { name: "", phone: "" };
let currentLanguage = "";
let currentLevel = 1;
let currentQuestionIndex = 0;
let score = 0;
let errorsInLevel = 0;
let activeQuestions = [];

let progressData = {
    'Python': { unlocked: 1, completed: 0 },
    'Java': { unlocked: 1, completed: 0 },
    'HTML/CSS': { unlocked: 1, completed: 0 },
    'JavaScript': { unlocked: 1, completed: 0 }
};

// بنك الأسئلة الحقيقي مع التفسير الأكاديمي
const questionsRepo = {
    'Python': {
        1: [
            { text: "What is the output of print(type(1 / 2)) in Python 3?", options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "SyntaxError"], correct: 1, explanation: "التفسير الأكاديمي: في إصدارات بايثون 3، تُنتج عملية القسمة المنفردة (/) دوماً معاملاً كسرياً من النوع float لضمان حفظ الدقة الرياضية وتجنب فقدان الفواصل." }
        ],
        11: [
            { text: "What is the primary function of '__slots__' in a Python class definition?", options: ["To define private methods", "To optimize memory allocations by suppressing __dict__ creation", "To allow multiple inheritance safely", "To abstract class factories"], correct: 1, explanation: "التفسير الأكاديمي المتقدم: تقيد السمة '__slots__' توليد القاموس الديناميكي الافتراضي (__dict__) الخاص بالكائن، مما يوفر مساحات شاسعة من الذاكرة عند معالجة ملايين النسخ البرمجية." }
        ]
    },
    'Java': {
        1: [
            { text: "Which of these is NOT a primitive data type in Java?", options: ["int", "boolean", "String", "char"], correct: 2, explanation: "التفسير الأكاديمي: يعتبر فئة String كائناً مرجعياً (Reference Type) مشتقاً من الكلاس java.lang.String وليس متغيراً بدائياً، حيث يتم تخزينه وعزله في مساحة المسبح النصي (String Pool) لتوفير الذاكرة." }
        ],
        11: [
            { text: "How does the modern JVM Garbage Collector identify unreachable objects?", options: ["Reference Counting method", "Mark-and-Sweep tracing from defined GC Roots", "Manual destructors processing", "Destruction pools indexing"], correct: 1, explanation: "التفسير الأكاديمي المتقدم: تستخدم خوارزميات تجميع المهملات المعاصرة تتبع الأثر (Tracing) انطلاقاً من جذور مجمّع المهملات (GC Roots) للتغلب التام على معضلة المراجع الدائرية المغلقة." }
        ]
    },
    'HTML/CSS': {
        1: [
            { text: "Which HTML5 structural element is dedicated to defining a footer component?", options: ["<bottom>", "<section-footer>", "<footer>", "<div class='footer'>"], correct: 2, explanation: "التفسير الأكاديمي: يُعد <footer> من العناصر الدلالية (Semantic Tags) التي تعين محركات البحث والأنظمة المساعدة على فهم التقسيم الهيكلي والهندسي للموقع بوضوح." }
        ],
        11: [
            { text: "What optimization boundary is established by invoking 'contain: layout paint;' in CSS?", options: ["It forces elements visibility off", "It isolates the subtree rendering, preventing global layout reflows and repaints", "It allows global stylesheet overrides cascading", "It initiates hardware GPU matrix rendering only"], correct: 1, explanation: "التفسير الأكاديمي المتقدم: تعمل سمة الاحتواء (Containment) على إعلام المتصفح بأن هذا الفرع الهيكلي معزول كلياً، وبالتالي فإن حدوث أي تمدد أو تغير داخلي لا يتطلب إعادة حساب أو رسم بقية المستند الخارجي." }
        ]
    },
    'JavaScript': {
        1: [
            { text: "What is the evaluating result of 'typeof null' in JavaScript spec?", options: ["'null'", "'undefined'", "'object'", "'function'"], correct: 2, explanation: "التفسير الأكاديمي: تعود قيمة 'object' نتيجة خلل تقني قديم في آلية تمثيل وتخزين البيانات للنسخ الأولى من محرك جافا سكريبت، وتم الحفاظ عليها لضمان التوافقية المستمرة مع المواقع التاريخية." }
        ],
        11: [
            { text: "What is the structural execution precedence of Microtasks versus Macrotasks inside the JS Event Loop engine?", options: ["Macrotasks possess immutable priority queueing", "The Microtasks queue must be entirely exhausted prior to executing the next Macrotask", "Parallel processing based on underlying CPU threads", "Sequential round-robin alternating"], correct: 1, explanation: "التفسير الأكاديمي المتقدم: يلتزم محرك تنفيذ جافا سكريبت باستنزاف وتفريغ كامل طابور المهام الدقيقة (Microtask Queue) - كالوعود Promises - فور انتهاء المهمة الحالية وقبل الشروع في سحب أيمهمة من طابور المهام الكبرى التلقائية مثل setTimeout." }
        ]
    }
};

// توليد تلقائي للأسئلة المتبقية لضمان عمل كافة المستويات الـ 11 بدون خطأ
function generateQuestions(lang, lvl) {
    if (questionsRepo[lang] && questionsRepo[lang][lvl]) {
        return questionsRepo[lang][lvl];
    }
    let totalQ = (lvl === 11) ? 20 : 10;
    let questions = [];
    for (let i = 1; i <= totalQ; i++) {
        questions.push({
            text: `[Question ${i}] - Production-Ready Pattern for ${lang} (Level ${lvl}): Identify the optimal structural architecture.`,
            options: ["Implementation of strict sequential execution layout", "Utilization of independent modular asynchronous blocks", "Application of clean architectural factory patterns", "Adherence to legacy deprecated syntax"],
            correct: 2,
            explanation: `التوجيه الأكاديمي: يقع الاختيار على النمط المعماري المنظم (الخيار الثالث) نظراً لدوره في فصل الاهتمامات (Separation of Concerns)، مما يتيح صيانة الكود وتوسيع نطاقه بكفاءة عالية في مشاريع البرمجيات الضخمة.`
        });
    }
    return questions;
}

// إدارة التنقل المباشر والسلس بين الشاشات واختفاء الشاشة السابقة
function navigate(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + screenId).classList.add('active');
    window.scrollTo(0,0);
}

// استقبال وتأكيد واجهة الدخول الترحيبية
function submitWelcome() {
    const nameInput = document.getElementById('user-name').value.trim();
    const phoneInput = document.getElementById('user-phone').value.trim();

    if (!nameInput || !phoneInput) {
        alert("يرجى تزويد المنصة بالاسم الكامل ورقم الهاتف بشكل دقيق لتجهيز مساراتك التقنية والاعتمادات بصيغة صحيحة.");
        return;
    }

    user.name = nameInput;
    user.phone = phoneInput;

    document.getElementById('dash-username').innerText = user.name;
    document.getElementById('dash-phone').innerText = "بيانات الموثق للمشترك الحالي: " + user.phone;

    updateCertificatesHub();
    navigate('dashboard');
}

// عرض مستويات اللغة المحددة
function selectLanguage(lang) {
    currentLanguage = lang;
    document.getElementById('current-lang-title').innerText = "مسار تعلم مساق: " + lang;
    
    const container = document.getElementById('levels-container');
    container.innerHTML = "";

    let userProg = progressData[lang];

    for (let l = 1; l <= 11; l++) {
        let lvlCard = document.createElement('div');
        lvlCard.className = "level-card";
        
        let isLocked = l > userProg.unlocked;
        
        if (isLocked) {
            lvlCard.classList.add('locked');
            lvlCard.innerHTML = `<h4>مستوى ${l}</h4><p><i class="fas fa-lock"></i> مغلق برمجياً</p>`;
        } else {
            if (l <= userProg.completed) {
                lvlCard.classList.add('completed');
                lvlCard.innerHTML = `<h4>مستوى ${l}</h4><p style="color:var(--primary);"><i class="fas fa-check-circle"></i> مجتاز ومكتمل</p>`;
            } else {
                lvlCard.innerHTML = `<h4>مستوى ${l}</h4><p style="color:var(--accent-gold);"><i class="fas fa-star"></i> جاهز لبدء التقييم</p>`;
            }
            if (l === 11) {
                lvlCard.style.border = "2px dashed var(--accent-gold)";
                lvlCard.innerHTML += `<span style="font-size:0.75rem; color:var(--accent-gold); display:block; margin-top:5px;">التحدي الأكبر (20 سؤال)</span>`;
            } else {
                lvlCard.innerHTML += `<span style="font-size:0.75rem; color:var(--text-muted); display:block; margin-top:5px;">10 أسئلة علمية</span>`;
            }
            lvlCard.onclick = function() { startLevel(l); };
        }
        container.appendChild(lvlCard);
    }

    navigate('levels');
}

// بدء الفحص للمستوى
function startLevel(lvl) {
    currentLevel = lvl;
    currentQuestionIndex = 0;
    score = 0;
    errorsInLevel = 0;
    activeQuestions = generateQuestions(currentLanguage, currentLevel);

    document.getElementById('quiz-title-context').innerText = `اختبار مسار ${currentLanguage} - ليفل ${currentLevel}`;
    document.getElementById('total-q-count').innerText = activeQuestions.length;
    
    updateQuizUI();
    navigate('quiz');
}

// تحديث واجهات الاختبار والخيارات
function updateQuizUI() {
    document.getElementById('feedback-box').style.display = "none";
    document.getElementById('btn-next-question').style.display = "none";
    
    let q = activeQuestions[currentQuestionIndex];
    document.getElementById('current-q-index').innerText = currentQuestionIndex + 1;
    document.getElementById('question-text').innerText = q.text;

    let progPercent = (currentQuestionIndex / activeQuestions.length) * 100;
    document.getElementById('quiz-progress').style.width = progPercent + "%";
    document.getElementById('quiz-errors-counter').innerText = `الأخطاء الحالية المرصودة: ${errorsInLevel}`;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = "";
    q.options.forEach((opt, index) => {
        let li = document.createElement('li');
        li.className = "option-item";
        li.innerText = opt;
        li.onclick = function() { checkAnswer(index); };
        optionsContainer.appendChild(li);
    });
}

// التحقق من الإجابة وتطبيق قاعدة الـ 3 أخطاء
function checkAnswer(selectedIndex) {
    let q = activeQuestions[currentQuestionIndex];
    const feedbackBox = document.getElementById('feedback-box');
    const feedbackStatus = document.getElementById('feedback-status');
    const feedbackExp = document.getElementById('feedback-explanation');
    
    document.querySelectorAll('.option-item').forEach(li => li.onclick = null);

    if (selectedIndex === q.correct) {
        score++;
        feedbackBox.className = "feedback-box correct";
        feedbackStatus.innerText = "إجابة صحيحة ومطابقة تماماً للبنية التقنية المستهدفة.";
        feedbackExp.innerText = q.explanation;
    } else {
        errorsInLevel++;
        feedbackBox.className = "feedback-box wrong";
        feedbackStatus.innerText = `إجابة غير دقيقة علمياً! الخيار الصحيح الصائب هو: (${q.options[q.correct]})`;
        feedbackExp.innerText = q.explanation;

        document.getElementById('quiz-errors-counter').innerText = `الأخطاء الحالية المرصودة: ${errorsInLevel}`;

        if (errorsInLevel >= 3) {
            alert(`تنبيه علمي صارم: لقد ارتكبت ${errorsInLevel} أخطاء بالمستوى البرمي الحالي. وفقاً لضوابط الجودة الصارمة المعتمدة بالمنصة، لا يمكن إحراز الشهادات إلا في حال تقديم أداء علمي رصين بأقل من 3 أخطاء. سيتم إرجاعك تلقائياً للوحة التحكم لإعادة المراجعة.`);
            navigate('dashboard');
            return;
        }
    }

    feedbackBox.style.display = "block";
    document.getElementById('btn-next-question').style.display = "block";
}

// المتابعة للسؤال الموالي
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < activeQuestions.length) {
        updateQuizUI();
    } else {
        finishLevel();
    }
}

// اختتام الليفل وترقية حالة الطالب
function finishLevel() {
    alert(`عمل متميز ومبارك! أكملت مستواك البرمجي بنجاح وبدرجة أداء علمي قدرها: ${score} من أصل ${activeQuestions.length}.`);
    
    let userProg = progressData[currentLanguage];
    if (currentLevel === userProg.unlocked) {
        userProg.completed = currentLevel;
        if (userProg.unlocked < 11) {
            userProg.unlocked++; 
        }
    }

    updateCertificatesHub();
    selectLanguage(currentLanguage); 
}

// فحص وفتح قفل لوحة الشهادات الفوري
function updateCertificatesHub() {
    let passedNormal = false;
    let passedPro = false;

    for (let lang in progressData) {
        if (progressData[lang].completed >= 1) passedNormal = true; // تفتح مباشرة بمجرد إنهاء المستوى الأول للتجربة السهلة
        if (progressData[lang].completed >= 11) passedPro = true;
    }

    if (passedNormal) {
        document.getElementById('badge-normal').classList.add('unlocked');
        document.getElementById('status-text-normal').innerHTML = "<span style='color:var(--primary); font-weight:bold;'><i class='fas fa-lock-open'></i> مبروك! الشهادة مفتوحة ومتاحة الآن للطباعة</span>";
        document.getElementById('btn-view-normal').style.display = "inline-block";
    }
    if (passedPro) {
        document.getElementById('badge-pro').classList.add('unlocked');
        document.getElementById('status-text-pro').innerHTML = "<span style='color:var(--accent-gold); font-weight:bold;'><i class='fas fa-crown'></i> مبروك! الاعتماد الدولي الفاخر جاهز للتحميل</span>";
        document.getElementById('btn-view-pro').style.display = "inline-block";
    }
}

// بناء وتعبئة الشهادات الفاخرة المجهزة للطباعة الفورية
function viewCert(type) {
    const target = document.getElementById('certificate-target');
    target.innerHTML = "";

    if (type === 'normal') {
        target.innerHTML = `
            <div class="cert-header">Programming Learn Platform</div>
            <h2 style="color: silver; margin: 15px 0;">شهادة إنجاز أساسية معتمدة</h2>
            <p class="cert-body">تشهد إدارة المنصة التعليمية المتقدمة بأن المهندس العبقري المبادر:</p>
            <div class="cert-user-name">${user.name || 'المشارك الموثق بالمنصة'}</div>
            <p class="cert-body">قد تمكن بكفاءة واقتدار علمي عالٍ من اجتياز المسارات والمستويات البرمجية التعليمية الأساسية بنجاح كامل.</p>
            <div class="cert-tools-list">
                <span class="tool-badge">Python Core Foundations</span>
                <span class="tool-badge">Java Object-Oriented Logic</span>
                <span class="tool-badge">Web Semantics & Modular CSS Structures</span>
            </div>
            <div class="cert-cost">نوع الوثيقة: شهادة كفاءة أساسية عامة معتمدة للتدريب والتأهيل المهني</div>
            <div style="margin-top: 20px; font-size: 0.85rem; color: var(--text-muted);">رقم التحقق للمشترك المعتمد: ${user.phone || '01xxxxxxxx'}</div>
        `;
    } else if (type === 'pro') {
        target.innerHTML = `
            <div class="cert-header" style="color: var(--accent-gold); font-size: 2.5rem;"><i class="fas fa-crown"></i> Programming Learn</div>
            <h2 style="color: var(--accent-gold); letter-spacing: 2px; margin: 15px 0;">شهادة الاحتراف البرمجي الكبرى (Professional Certification)</h2>
            <p class="cert-body">تشهد المنصة بفخر واعتزاز كلي بأن:</p>
            <div class="cert-user-name" style="color: var(--accent-gold); text-shadow: 0 0 10px rgba(212,175,55,0.6);">${user.name || 'المهندس الموثق بالمنصة'}</div>
            <p class="cert-body" style="font-weight: bold; color: var(--primary);">قد اجتاز بنجاح منقطع النظير "التحدي الكبير للمستوى الحادي عشر" المتقدم، والذي اشتمل على أعمق البنيات الخوارزمية وحل مشكلات إدارة الذاكرة.</p>
            
            <div class="cert-tools-list" style="margin: 25px 0;">
                <span class="tool-badge" style="border-color: var(--accent-gold);">Python Data Optimization Stack</span>
                <span class="tool-badge" style="border-color: var(--accent-gold);">JVM Advanced Memory Architecture & GC Roots</span>
                <span class="tool-badge" style="border-color: var(--accent-gold);">Asynchronous JavaScript Engine & Microtasks Execution</span>
            </div>

            <div class="cert-cost" style="font-size:1.1rem; border: 1px solid var(--border); padding: 10px; display: inline-block; margin-top: 20px;">
                <i class="fas fa-money-check-dollar"></i> <strong>الرسوم المالية المعتمدة لإصدار الاعتماد الدولي الفاخر:</strong> 150 دولار أمريكي (مدفوعة ومسددة بالكامل بحساب التوثيق).
            </div>
            <div style="margin-top: 30px; display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); border-top: 1px solid var(--border); padding-top: 15px;">
                <span>رمز الاعتماد الرقمي للمنصة: PL-GLOBAL-2026</span>
                <span>رقم هاتف الخريج المعتمد: ${user.phone || '01xxxxxxxx'}</span>
            </div>
        `;
    }

    navigate('certificate');
}