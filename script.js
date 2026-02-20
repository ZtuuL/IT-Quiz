// Quizfragenpool

const questionPool = {
    easy: [

        // Leicht (1-3)
        {
            question: "Was ist die Basis des Binärsystems?",
            answers: ["2", "8", "0", "10"],
            correct: 0,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Welche Programmiersprache wurde von Guido van Rossum entwickelt?",
            answers: ["Java", "Python", "C++", "JavaScript"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was bedeutet die Abkürzung 'CPU'?",
            answers: ["Computer Processing Unit", "Central Processing Unit", "Core Processing Unit", "Central Program Unit"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was ist ein Byte?",
            answers: ["2 Bit", "4 Bit", "8 Bit", "16 Bit"],
            correct: 2,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was ist ein Backup?",
            answers: ["Ein neues Programm", "Eine Sicherheitskopie", "Ein Passwort", "Ein Update"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was ist ein Server?",
            answers: ["Eine Software", "Ein Gerät zur Datenspeicherung", "Ein Computer, der Dienste bereitstellt", "Ein Peripheriegerät"],
            correct: 2,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Welche Dateiendung gehört zu einem Bildformat?",
            answers: [".docx", ".jpg", ".mp3", ".exe"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Welche Funktion hat ein Betriebssystem?",
            answers: ["Es schützt vor Viren", "Es speichert dauerhaft Daten", "Es erstellt Webseiten", "Es verwaltet Hardware und Software"],
            correct: 3,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was passiert beim Kompilieren eines Programms?",
            answers: ["Der Code wird in Maschinensprache übersetzt", "Der Code wird gelöscht", "Der Code wird formatiert", "Der Code wird gespeichert"],
            correct: 0,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was ist ein 'Cookie' im Zusammenhang mit Webseiten?",
            answers: ["Ein Plugin", "Eine Textdatei zur Speicherung von Nutzerdaten", "Ein Virus", "Ein Werbebanner"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Welche Aufgabe hat ein Router?",
            answers: ["Er speichert Daten", "Er zeigt Webseiten an", "Er schützt vor Viren", "Er verbindet Netzwerke miteinander"],
            correct: 3,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Welche Einheit ist die kleinste in der digitalen Datenverarbeitung?",
            answers: ["Bit", "Kilobit", "Kilobyte", "Byte"],
            correct: 0,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was beschreibt einen Algorithmus am besten?",
            answers: ["Eine Programmiersprache", "Eine grafische Benutzeroberfläche", "Eine strukturierte Handlungsweise", "Ein Fehler im System"],
            correct: 2,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Welche Programmiersprache ist besonders Einsteigerfreundlich?",
            answers: ["HTML", "Python", "C#", "CSS"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was ist ein Open-Source-Programm?",
            answers: ["Eine Software mit Werbung", "Eine Testversion eines Programms", "Eine kostenpflichtige Applikation", "Eine Software, deren Quellcode öffentlich zugänglich ist"],
            correct: 3,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was bedeutet 'Drag and Drop'?",
            answers: ["Objekte werden per Maus verschoben", "Daten werden gelöscht", "Dateien werden verschlüsselt", "Programme werden installiert"],
            correct: 0,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Wofür steht 'LAN'?",
            answers: ["Large Access Node", "Logical Area Network", "Local Area Network", "Local Application Network"],
            correct: 2,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was bedeutet 'API'?",
            answers: ["Advanced Program Integration", "Automated Process Input", "Application Process Interface", "Application Programming Interface"],
            correct: 3,
            difficulty: "easy",
            points: 10
        },
        {
            question: "'USB' steht für?",
            answers: ["United System Board", "Universal Serial Bus", "Universal Software Base", "User Service Backup"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
        {
            question: "Was bedeutet 'BIOS'?",
            answers: ["Binary Input Output Service", "Basic Input Output System", "Basic Internal Operating System", "Binary Integrated Output System"],
            correct: 1,
            difficulty: "easy",
            points: 10
        },
    ],
    medium: [

        // Mittel (4-6)
        {
            question: "Was ist ein Stack in der Informatik?",
            answers: ["Eine Warteschlange", "Ein LIFO-Datenspeicher", "Ein Dateisystem", "Ein Netzwerkprotokoll"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Wofür wird das Protokoll HTTPS verwendet?",
            answers: ["Für verschlüsselte Datenübertragung im Web", "Für E-Mail-Kommunikation zwischen Clients", "Für sichere Datenübertragung im LAN", "Für schnelle NFC-Verbindungen"],
            correct: 0,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Welches OSI-Schicht-Modell ist für die Wegfindung (Routing) zuständig?",
            answers: ["Transport Layer", "Data Link Layer", "Network Layer", "Application Layer"],
            correct: 2,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein 'Deadlock'?",
            answers: ["Ein Fehler im Quellcode", "Ein Zustand, in dem sich Prozesse gegenseitig blockieren", "Ein Datenverlust einer Datenbank", "Ein Hardwardefekt"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein Repository bei Versionskontrollsystemen?",
            answers: ["Ein Backup-Server für wichtige Daten", "Ein Speicherort für Quellcode", "Ein Compiler", "Ein verschlüsseltes Netzwerkprotokoll"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein DHCP-Server?",
            answers: ["Ein Server zur Vergabe von IP-Adressen", "Ein Server für E-Mails", "Ein Server zur Anfrage von Webseiten", "Ein Server für eine sichere Peer to Peer-Verbindung"],
            correct: 0,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein 'Join' in SQL?",
            answers: ["Das Löschen von Datensätzen aus einer Datenbank", "Das Erstellen einer neuer Datentabelle", "Das Kombinieren von Daten aus Tabellen", "Das Verschlüsseln von Daten innerhalb einer Tabelle"],
            correct: 2,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein Cache?",
            answers: ["Eine dauerhafte Speicherlösung für Backups", "Eine Serverstruktur zur Einrichtung von Backupservern", "Ein Netzwerkprotokoll für sichere Kommunikation in einer Cloud", "Ein schneller Zwischenspeicher für häufig genutzte Daten"],
            correct: 3,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein Hashwert?",
            answers: ["Ein Wert, der durch eine Verschlüsselung entsteht", "Ein Wert, der aus Daten berechnet wird", "Ein Wert, der einen Boolean ausgibt", "Ein Wert, der Methoden in einer Klassen deklariert"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist der Zweck eines Primärschlüssels in einer Datenbank?",
            answers: ["Er verhindert doppelte Datensätze", "Er verschlüsselt alle gespeicherten Daten", "Er identifiziert Datensätze eindeutig", "Er verbindet Datentabellen miteinander"],
            correct: 2,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was passiert bei einer 'DoS-Attacke'?",
            answers: ["Ein Server wird mit Anfragen überlastet", "Daten auf einem Server werden verschlüsselt und unlesbar", "Verbreitung eines Virus im Netzwerk", "Ein unregistrierter Benutzer erhält Adminrecht eines Servers"],
            correct: 0,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Welche der folgenden Aussagen zu IPv6 ist falsch?",
            answers: ["IPv6-Adressen bestehen aus 128 Bit", "IPv6 wurde eingeführt, weil IPv4-Adressen knapp werden", "IPv6 ist nicht mit IPv4 kompatibel", "IPv6 verwendet ausschließlich Zahlen"],
            correct: 3,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein typischer Anwendungsfall für das FTP-Protokoll?",
            answers: ["Webseiten verschlüsseln", "Dateien zwischen Clients übertragen", "E-Mails versenden", "Datenbanken abfragen"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein typischer Zweck von RAID-Systemen?",
            answers: ["Die Erhöhung der Datensicherheit und Geschwindigkeit", "Die Verschlüsselung von Netzwerkdaten", "Die verwaltung von Benutzerrechten", "Die Komprimierung von Dateien"],
            correct: 0,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein 'Ping' im Netzwerkbereich?",
            answers: ["Ein Algorithmus zur Verschlüsselung", "Ein Dateiformat", "Ein Befehl, um die Erreichbarkeit eines anderen Rechners zu testen", "Ein Befehl, zur Ortung von Fehlern im Netzwerk"],
            correct: 2,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein Vorteil von relationalen Datenbanken gegenüber NoSQL-Datenbanken ?",
            answers: ["Sie sind immer schneller", "Sie benötigen keine Grundstruktur", "Sie speichern Daten ausschließlich als lesbaren Text", "Sie unterstützen komplexe Abfragen mit SQL"],
            correct: 3,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein 'Token' im Kontext der IT-Sicherheit?",
            answers: ["Ein Bauteil in einem Switch", "Ein einmalig verwendbarer Code zur Authentifizierung", "Ein Befehl zur Vergabe von Adminrechten", "Eine Verschlüsselung zur Kommunikation mit der Firewall"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
        {
            question: "Was ist ein 'Branch' in Versionskontrollsystemen?",
            answers: ["Ein Backup des gesamten Projekts", "Eine fehlerhafte Codezeile im Quellcode", "Eine parallele Entwicklungslinie im Projekt", "Eine Verknüpfung von verschiedenen Benutzerkonten"],
            correct: 1,
            difficulty: "medium",
            points: 20
        },
    ],
    hard: [

        // Schwer (7-8)
        {
            question: "Was ist die Zeitkomplexität für die Suche in einem balancierten Binärbaum?",
            answers: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            correct: 1,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Welches Design Pattern trennt die Erzeugung eines komplexen Objekts von seiner Repräsentation?",
            answers: ["Singleton", "Factory", "Builder", "Observer"],
            correct: 2,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Was ist der Unterschied zwischen TCP und UDP?",
            answers: ["TCP ist verbindungslos, UDP verbindungsorientiert", "UDP ist langsamer als TCP", "TCP wird nur für Video-Streaming verwendet", "TCP garantiert die Reihenfolge und Zuverlässigkeit der Daten"],
            correct: 3,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Was ist ein 'Semaphore' in der Betriebssystemprogrammierung?",
            answers: ["Ein Protokoll zur Datenübertragung", "Eine Entwicklungsumgebung für Netzwerkadministratoren", "Eine Methode zur Synchronisation von Prozessen", "Ein Dienst zur Bereitstellung von Netzwerkanalysen"],
            correct: 2,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Welche SQL-Anweisung erzeugt einen Index?",
            answers: ["CREATE INDEX", "MAKE INDEX", "NEW INDEX", "INSERT INDEX"],
            correct: 0,
            difficulty: "hard",
            points: 30
        },
        {
            question: "In welcher Schicht des OSI-Modells arbeitet das TCP-Protokoll?",
            answers: ["Anwendungsschicht", "Transportschicht", "Netzwerkschicht", "Sicherungsschicht"],
            correct: 1,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Welches Dateisystem wird standardmäßig von modernen Linux-Distributionen genutzt?",
            answers: ["NTFS", "FAT32", "ext4", "APFS"],
            correct: 2,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Wie viele Bytes umfasst ein MAC-Adressfeld?",
            answers: ["4", "6", "8", "16"],
            correct: 1,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Was versteht man unter einem 'Zero-Day-Exploit'?",
            answers: ["Ein Patch, der am Veröffentlichungstag bereitsteht", "Ein Angriff ohne bekannte Sicherheitslücke", "Ein Angriff auf eine unbekannte Schwachstelle", "Ein Tool zum Zurücksetzen von Passwörtern"],
            correct: 2,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Was bedeutet 'ACID' in Datenbanken?",
            answers: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Integrity, Data", "API, Cache, Index, Data", "Atomic, Cryptographic, Integrity, Delivery"],
            correct: 0,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Welcher Port ist standardmäßig für HTTPS reserviert?",
            answers: ["21", "80", "420", "443"],
            correct: 3,
            difficulty: "hard",
            points: 30
        },
        {
            question: "Welche Zeitkomplexität hat der beste Fall von Quicksort?",
            answers: ["O(n²)", "O(n log n)", "O(log n)", "O(n)"],
            correct: 1,
            difficulty: "hard",
            points: 30
        },
    ],

    expert: [

        // Pro (9-10)
        {
            question: "Was ist der Hauptvorteil von B-Trees gegenüber Binary Search Trees für Datenbanken?",
            answers: ["Schnellere Suche in RAM", "Reduzierte Disk I/O Operationen", "Einfachere Implementation", "Geringerer Speicherverbrauch"],
            correct: 1,
            difficulty: "expert",
            points: 40
        },
        {
            question: "Welches Problem ist NP-vollständig?",
            answers: ["Sortieren eines Arrays", "Traveling Salesman Problem", "Binäre Suche", "Dijkstra's Algorithmus"],
            correct: 1,
            difficulty: "expert",
            points: 40
        },
        {
            question: "Welches Problem löst der Paxos-Algorithmus?",
            answers: ["Deadlock-Erkennung", "Konsens in verteilten Systemen", "Hash-Kollisionen", "Scheduling in Betriebssystemen"],
            correct: 1,
            difficulty: "expert",
            points: 40
        },
        {
            question: "Welche Eigenschaft unterscheidet B-Trees von B+Trees?",
            answers: ["B-Trees speichern nur Schlüssel, B+Trees nur Zeiger", "B-Trees können keine Duplikate speichern, B+Trees schon", "B+Trees unterstützen keine Balancierung", "Bei B+Trees befinden sich alle Werte ausschließlich in den Blattknoten"],
            correct: 3,
            difficulty: "expert",
            points: 40
        },
        {
            question: "Was passiert bei einer 'Spectre'-Attacke?",
            answers: ["Missbrauch spekulativer Ausführung von CPUs zum Auslesen von Speicher", "Überlastung des Hauptspeichers durch Threads", "Manipulation von Festplattensektoren", "Abfangen von TLS-Verbindungen über gefälschte Zertifikate"],
            correct: 0,
            difficulty: "expert",
            points: 40
        },
        {
            question: "Was ist die Hauptidee hinter dem 'Lamport-Zeitstempel'?",
            answers: ["Zeitmessung in Millisekunden über NTP", "Hardware-Synchronisation von Prozessoren", "Logische Zeitordnung von Ereignissen in verteilten Systemen", "Verteilung von Unix-Epoch-Zeit"],
            correct: 2,
            difficulty: "expert",
            points: 30
        },
        {
            question: "Welcher Angriff nutzt Rowhammer-Schwachstellen im Arbeitsspeicher?",
            answers: ["Privilege Escalation durch Bitflips", "Timing-Angriff auf Caches", "Seitenkanalangriff über Stromverbrauch", "SQL-Injection"],
            correct: 0,
            difficulty: "expert",
            points: 40
        }
    ]
};

// Aktuelle Quiz-Fragen für diese Runde
let questions = [];

// Spielstatus
let currentQuestionIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let playerName = "";
let selectedAnswer = null;
let isAnswered = false;

// Initialisierung Leaderboard
function init() {
    loadLeaderboard();
}

// Funktion zum zufälligen Auswählen von Fragen
function getRandomQuestions(array, count) {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Generiere 10 Fragen für eine Runde
function generateQuizQuestions() {
    const selectedQuestions = [];

    // 3 leichte Fragen
    selectedQuestions.push(...getRandomQuestions(questionPool.easy, 3));

    // 3 mittlere Fragen
    selectedQuestions.push(...getRandomQuestions(questionPool.medium, 3));

    // 2 schwere Fragen
    selectedQuestions.push(...getRandomQuestions(questionPool.hard, 2));

    // 2 Experten-Fragen
    selectedQuestions.push(...getRandomQuestions(questionPool.expert, 2));

    return selectedQuestions;
}

// Starte Quiz
function startQuiz() {
    playerName = document.getElementById('playerName').value.trim();
    if (!playerName) {
        alert('Bitte gib deinen Namen ein!');
        return;
    }

    // Generiere neue zufällige Fragen für diese Runde
    questions = generateQuizQuestions();

    // Reset des Spielstatus
    currentQuestionIndex = 0;
    score = 0;
    correctCount = 0;
    wrongCount = 0;

    // Wechsel des Bildschirms
    document.querySelector('.start-screen').classList.remove('screen-active');
    document.querySelector('.quiz-screen').classList.add('screen-active');

    // Laden der ersten Frage
    loadQuestion();
}

// Laden des Fragenblocks
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    isAnswered = false;
    selectedAnswer = null;

    const question = questions[currentQuestionIndex];

    // Update des Fortschritts
    document.getElementById('progressFill').style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    // Update des Headers
    document.getElementById('questionNumber').textContent =
        `${currentQuestionIndex + 1}/10`;
    document.getElementById('currentScore').textContent = score;

    // Update der Schwierigkeit
    const difficultyBadge = document.getElementById('difficultyBadge');
    difficultyBadge.className = `difficulty ${question.difficulty}`;
    difficultyBadge.textContent =
        question.difficulty === 'easy' ? 'Leicht' :
            question.difficulty === 'medium' ? 'Mittel' :
                question.difficulty === 'hard' ? 'Schwer' : 'Experte';

    // Update der Fragen
    document.getElementById('questionText').textContent = question.question;

    // Generiere die Antwortbuttons
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => selectAnswer(index);
        answersContainer.appendChild(btn);
    });
}

// Antwortauswahl
function selectAnswer(answerIndex) {
    if (isAnswered) return;

    isAnswered = true;
    selectedAnswer = answerIndex;

    const question = questions[currentQuestionIndex];
    const answerBtns = document.querySelectorAll('.answer-btn');

    // Markierung der ausgewählten Antwort
    answerBtns[answerIndex].classList.add('selected');

    // Zeige richtige/falsche Antwort
    setTimeout(() => {
        if (answerIndex === question.correct) {
            answerBtns[answerIndex].classList.add('correct');
            score += question.points;
            correctCount++;
            document.getElementById('currentScore').textContent = score;
        } else {
            answerBtns[answerIndex].classList.add('wrong');
            answerBtns[question.correct].classList.add('correct');
            wrongCount++;
        }

        // Nächste Frage nach kurzer Verzögerung
        setTimeout(() => {
            currentQuestionIndex++;
            loadQuestion();
        }, 1500);
    }, 500);
}

// Ergebnis
function showResults() {
    // Speicherung ins Leaderboard
    saveToLeaderboard(playerName, score);

    // Wechsel des Bildschirms
    document.querySelector('.quiz-screen').classList.remove('screen-active');
    document.querySelector('.result-screen').classList.add('screen-active');

    // Update der Ergebnisse
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctAnswers').textContent = correctCount;
    document.getElementById('wrongAnswers').textContent = wrongCount;
    document.getElementById('accuracyRate').textContent =
        Math.round((correctCount / questions.length) * 100) + '%';
}

// Neustart des Quiz
function restartQuiz() {
    document.querySelector('.result-screen').classList.remove('screen-active');
    document.querySelector('.start-screen').classList.add('screen-active');
    document.getElementById('playerName').value = playerName;
}

// Zeige den Startbildschirm
function showStartScreen() {
    document.querySelectorAll('.quiz-screen, .result-screen, .leaderboard-screen')
        .forEach(screen => screen.classList.remove('screen-active'));
    document.querySelector('.start-screen').classList.add('screen-active');
}

// Zeige das Leaderboard
function showLeaderboard() {
    document.querySelectorAll('.start-screen, .quiz-screen, .result-screen')
        .forEach(screen => screen.classList.remove('screen-active'));
    document.querySelector('.leaderboard-screen').classList.add('screen-active');

    displayLeaderboard();
}

// Speicherung ins Leaderboard
function saveToLeaderboard(name, score) {
    let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];

    leaderboard.push({
        name: name,
        score: score,
        date: new Date().toISOString()
    });

    // Sortieren nach absteigendem Ergebnis
    leaderboard.sort((a, b) => b.score - a.score);

    // Anzeigen nur der Top 10
    leaderboard = leaderboard.slice(0, 10);

    localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
}

// Lade Leaderboard
function loadLeaderboard() {
    const leaderboard = localStorage.getItem('quizLeaderboard');
    if (!leaderboard) {
        localStorage.setItem('quizLeaderboard', JSON.stringify([]));
    }
}

// Anzeigen des aktualisierten Leaderboards
function displayLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    const leaderboardList = document.getElementById('leaderboardList');

    if (leaderboard.length === 0) {
        leaderboardList.innerHTML =
            '<li style="text-align: center; color: #888; padding: 40px;">Noch keine Einträge vorhanden</li>';
        return;
    }

    leaderboardList.innerHTML = '';

    leaderboard.forEach((entry, index) => {
        const li = document.createElement('li');
        li.className = 'leaderboard-item';

        // Hinzufügen der Medaillen für die Top 3
        if (index === 0) li.classList.add('gold');
        else if (index === 1) li.classList.add('silver');
        else if (index === 2) li.classList.add('bronze');

        li.innerHTML = `
                    <span class="rank">${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '#' + (index + 1)}</span>
                    <span class="player-name">${entry.name}</span>
                    <span class="player-score">${entry.score} Punkte</span>
                `;

        leaderboardList.appendChild(li);
    });
}

// Initialisierung des Quiz
init();