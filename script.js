const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const partnerInput = document.getElementById('partner');
const checkPartnerBtn = document.getElementById('checkPartner');
const partnerInfo = document.getElementById('partnerInfo');
const amountInput = document.getElementById('amount');
const descriptionInput = document.getElementById('description');
const createBtn = document.getElementById('createDealBtn');

let partnerValid = false;

checkPartnerBtn.addEventListener('click', () => {
    const partner = partnerInput.value.trim();
    if (!partner) {
        partnerInfo.textContent = '❌ Введите @username или ID';
        partnerValid = false;
        updateCreateButton();
        return;
    }
    partnerInfo.innerHTML = ✅ Пользователь найден: <strong>${partner}</strong>;
    partnerValid = true;
    updateCreateButton();
});

function validateAmount() {
    const amount = parseInt(amountInput.value);
    return !isNaN(amount) && amount > 0;
}

function updateCreateButton() {
    const amountOk = validateAmount();
    const descOk = descriptionInput.value.trim().length > 0;
    createBtn.disabled = !(partnerValid && amountOk && descOk);
}

amountInput.addEventListener('input', updateCreateButton);
descriptionInput.addEventListener('input', updateCreateButton);

createBtn.addEventListener('click', () => {
    if (createBtn.disabled) return;
    const data = {
        action: 'create_deal',
        partner: partnerInput.value.trim(),
        amount: parseInt(amountInput.value),
        description: descriptionInput.value.trim()
    };
    tg.sendData(JSON.stringify(data));
    tg.close();
});

function applyTheme() {
    const isDark = tg.colorScheme === 'dark';
    document.body.style.backgroundColor = isDark ? '#1a0f0a' : '#faf0e6';
}
applyTheme();
tg.onEvent('themeChanged', applyTheme);