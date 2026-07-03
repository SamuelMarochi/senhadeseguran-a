// Seleção dos elementos do DOM
const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const btnDecrease = document.getElementById('btn-decrease');
const btnIncrease = document.getElementById('btn-increase');

const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');

const strengthText = document.getElementById('strength-text');
const strengthBar = document.getElementById('strength-bar');
const generateBtn = document.getElementById('generate-btn');

// Dicionário de caracteres disponíveis
const chars = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    number: '0123456789',
    symbol: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// Atualiza o texto que exibe o tamanho da senha
function updateLengthDisplay() {
    lengthVal.innerText = lengthSlider.value;
}

// Botão de diminuir o tamanho (-)
btnDecrease.addEventListener('click', () => {
    if (parseInt(lengthSlider.value) > parseInt(lengthSlider.min)) {
        lengthSlider.value = parseInt(lengthSlider.value) - 1;
        updateLengthDisplay();
        generatePassword();
    }
});

// Botão de aumentar o tamanho (+)
btnIncrease.addEventListener('click', () => {
    if (parseInt(lengthSlider.value) < parseInt(lengthSlider.max)) {
        lengthSlider.value = parseInt(lengthSlider.value) + 1;
        updateLengthDisplay();
        generatePassword();
    }
});

// Atualiza ao arrastar o slider de tamanho
lengthSlider.addEventListener('input', () => {
    updateLengthDisplay();
    generatePassword();
});

// Função principal que constrói a senha aleatória
function generatePassword() {
    let length = parseInt(lengthSlider.value);
    let allowedChars = '';
    let password = '';

    if (uppercaseEl.checked) allowedChars += chars.upper;
    if (lowercaseEl.checked) allowedChars += chars.lower;
    if (numbersEl.checked) allowedChars += chars.number;
    if (symbolsEl.checked) allowedChars += chars.symbol;

    if (allowedChars === '') {
        passwordDisplay.innerText = 'Selecione uma opção';
        updateStrength(0);
        return;
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    passwordDisplay.innerText = password;
    checkStrength(password, length);
}

// Analisa a qualidade e força da senha gerada
function checkStrength(password, length) {
    let score = 0;

    // Critérios que somam pontos de força
    if (length >= 8) score++;
    if (length >= 14) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    updateStrength(score);
}

// Altera visualmente a barra e o texto baseado no score de força
function updateStrength(score) {
    if (score <= 2) {
        strengthText.innerText = 'Fraca 🚫';
        strengthBar.style.width = '33%';
        strengthBar.style.backgroundColor = '#ef4444'; // Vermelho
    } else if (score <= 4) {
        strengthText.innerText = 'Média ⚠️';
        strengthBar.style.width = '66%';
        strengthBar.style.backgroundColor = '#f59e0b'; // Amarelo/Laranja
    } else {
        strengthText.innerText = 'Forte 💪';
        strengthBar.style.width = '100%';
        strengthBar.style.backgroundColor = '#10b981'; // Verde
    }
}

// Copia o conteúdo gerado para o clipboard (área de transferência)
copyBtn.addEventListener('click', () => {
    const password = passwordDisplay.innerText;
    if (password === 'Sua Senha Aqui' || password === 'Selecione uma opção') return;
    
    navigator.clipboard.writeText(password).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = 'Copiado!';
        setTimeout(() => copyBtn.innerText = originalText, 1500);
    });
});

// Eventos para gerar nova senha automaticamente ao alterar opções
generateBtn.addEventListener('click', () => generatePassword());

[uppercaseEl, lowercaseEl, numbersEl, symbolsEl].forEach(checkbox => {
    checkbox.addEventListener('change', () => generatePassword());
});

// Inicializa o gerador assim que o script roda no CodePen
generatePassword();
