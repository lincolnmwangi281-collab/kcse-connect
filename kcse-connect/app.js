// =========================================================
// CONFIGURATION & SETUP (NO API KEYS REQUIRED!)
// =========================================================
let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginBtn = document.getElementById('loginBtn');
    const postBtn = document.getElementById('postBtn');
    const subjectInput = document.getElementById('subjectInput');
    const questionInput = document.getElementById('questionInput');
    const questionsFeed = document.getElementById('questionsFeed');
    const resourceItems = document.querySelectorAll('.resource-item');

    // 1. Login Handling
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (!currentUser) {
                const username = prompt("Enter your name to sign in:");
                if (username && username.trim() !== "") {
                    currentUser = username.trim();
                    loginBtn.innerText = `Logout (${currentUser})`;
                }
            } else {
                currentUser = null;
                loginBtn.innerText = "Login / Sign Up";
            }
        });
    }

    // 2. Dynamic Forum Question + Instant Simulated AI Response
    if (postBtn && questionsFeed) {
        postBtn.addEventListener('click', () => {
            const subject = subjectInput.value.trim();
            const questionText = questionInput.value.trim();

            if (!subject || !questionText) {
                alert("Please fill in both the subject and your question!");
                return;
            }

            // Create the student's question card instantly
            const newCard = document.createElement('div');
            newCard.className = 'card';
            const authorName = currentUser ? currentUser : "Anonymous";

            newCard.innerHTML = `
                <h3>${subject.toUpperCase()}</h3>
                <p class="student-q"><strong>Question:</strong> ${questionText}</p>
                <span class="author">Posted by: ${authorName}</span>
                <hr style="border: 0; border-top: 1px dashed #ccc; margin: 15px 0;">
                <div class="ai-response">
                    <p class="loading">🤖 <em>AI Tutor is evaluating this KCSE query... analyzing syllabus structures...</em></p>
                </div>
            `;

            // Push it to the top of the feed
            questionsFeed.insertBefore(newCard, questionsFeed.firstChild);

            // Clear inputs
            questionInput.value = "";
            subjectInput.value = "";

            // Simulate network delay for a real AI experience (1.5 seconds)
            setTimeout(() => {
                const aiResponseContainer = newCard.querySelector('.ai-response');
                const simulatedMarkdown = generateMockExplanation(subject, questionText);
                aiResponseContainer.innerHTML = parseMarkdownToHTML(simulatedMarkdown);
            }, 1500);
        });
    }

    // 3. Resource Clicking (Instant Study Notes Generation)
    resourceItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            const subject = item.getAttribute('data-subject') || "General";
            const notesContainer = item.querySelector('.ai-notes');
            if (!notesContainer) return;

            notesContainer.innerHTML = `<p class="loading">⏳ Fetching optimized notes for ${subject}...</p>`;
            
            setTimeout(() => {
                const simulatedNotes = generateMockNotes(subject);
                notesContainer.innerHTML = parseMarkdownToHTML(simulatedNotes);
            }, 1200);
        });
    });
});

// =========================================================
// SIMULATED AI ENGINE (Syllabus-intelligent responses)
// =========================================================
function generateMockExplanation(subject, question) {
    const cleanSubject = subject.toLowerCase();
    
    if (cleanSubject.includes("chem") || cleanSubject.includes("mole")) {
        return `
### 📝 Direct Answer
The **Mole** is the SI unit for the amount of substance. One mole contains exactly **6.022 × 10²³** elementary particles (Avogadro's Number). To calculate moles, use the formula: 
$$\\text{Moles} = \\frac{\\text{Given Mass (g)}}{\\text{Molar Mass (g/mol)}}$$

### 💡 Core Concept Breakdown
- **Molar Mass:** The mass of one mole of a substance (atomic mass in grams).
- **Molar Gas Volume:** At standard temperature and pressure (S.T.P), 1 mole of any gas occupies **22.4 dm³**. At room temperature and pressure (R.T.P), it occupies **24.0 dm³**.

### 🎯 Exam Testing Angles
KNEC frequently tests calculations involving empirical formulas, gas volume ratios, and molarity titrations in Paper 1 and Paper 2.

### 📝 Similar Practice Questions
1. Calculate the number of moles present in 5.6g of Potassium Hydroxide (KOH). (K=39, O=16, H=1)
2. Determine the volume occupied by 3.2g of Oxygen gas at S.T.P. (O=16, Molar Gas Volume = 22.4L)
        `;
    } 
    
    if (cleanSubject.includes("phys") || cleanSubject.includes("gas") || cleanSubject.includes("law")) {
        return `
### 📝 Direct Answer
**Charles' Law** states that the volume of a fixed mass of gas is directly proportional to its absolute temperature, provided the pressure remains constant ($V \\propto T$).

### 💡 Core Concept Breakdown
- **Formula:** $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$
- **Absolute Temperature:** Temperature must *always* be converted to Kelvin ($K = ^\\circ C + 273$) before performing calculations.

### 🎯 Exam Testing Angles
Examiners love testing gas law graph interpretations (Volume vs. Kelvin Temperature) and combining Charles' and Boyle's laws into the ideal gas equation.

### 📝 Similar Practice Questions
1. A gas occupies $200\\text{ cm}^3$ at $27^\\circ\\text{C}$. What volume will it occupy at $87^\\circ\\text{C}$ if pressure is constant?
2. Explain why a balloon expands when placed in warm water using kinetic theory.
        `;
    }

    // Default response generator for any other topic typed in
    return `
### 📝 Direct Answer
Based on the KCSE Curriculum rules for **${subject}**, your question regarding "${question}" requires an understanding of foundational content standards and precise keyword placement.

### 💡 Core Concept Breakdown
- **Key Factor A:** Always define your terminologies early in structural explanations.
- **Key Factor B:** Link causes to observable effects to score full structured marks in Paper 2.

### 🎯 Exam Testing Angles
Questions of this nature carry 3 to 4 marks and demand step-by-step points rather than block paragraphs.

### 📝 Similar Practice Questions
1. State two primary factors that influence this process.
2. Outline the experimental setup required to demonstrate this concept.
    `;
}

function generateMockNotes(subject) {
    return `
### 📚 KCSE High-Yield Revision Notes: ${subject}
- **Core Summary:** Comprehensive summary breakdown covering critical syllabus subtopics.
- **Key Concepts to Memorize:** Ensure all definitions align directly with KNEC marking patterns.
- **Common Mistakes:** Avoid omitting state symbols in equations or units in final numerical outputs.

### 🎯 Prediction Exam Questions
1. Analyze how changes in external conditions alter the equilibrium state of this system. [3 Marks]
2. State the primary observation made during the course of this process. [1 Mark]
    `;
}

// =========================================================
// MINI MARKDOWN PARSER FOR WEB DISPLAY
// =========================================================
function parseMarkdownToHTML(text) {
    let htmlContent = '';
    const lines = text.split('\n');
    
    for (const line of lines) {
        let processedLine = line.trim();
        
        if (processedLine.startsWith('###')) {
            htmlContent += `<h3 style="color: #00b4d8; margin-top: 15px;">${processedLine.replace('###', '').trim()}</h3>`;
        } else if (processedLine.startsWith('##')) {
            htmlContent += `<h2 style="color: #fff;">${processedLine.replace('##', '').trim()}</h2>`;
        } else if (processedLine.startsWith('*') || processedLine.startsWith('-')) {
            let pureText = processedLine.replace(/^[\*\-\+]\s*/, '');
            htmlContent += `<li style="margin-left: 15px; margin-bottom: 5px; color: #e0e0e0;">${parseInlineStyles(pureText)}</li>`;
        } else if (processedLine.length > 0) {
            htmlContent += `<p style="margin-bottom: 10px; line-height: 1.5; color: #e0e0e0;">${parseInlineStyles(processedLine)}</p>`;
        }
    }
    return htmlContent;
}

function parseInlineStyles(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}