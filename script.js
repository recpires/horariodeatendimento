document.addEventListener('DOMContentLoaded', () => {
    updateDateAndStatus();
    // Atualiza o status a cada minuto para garantir precisão
    setInterval(updateDateAndStatus, 60000);
});

function updateDateAndStatus() {
    const now = new Date();
    
    // 1. Atualizar a data no subtítulo
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    // Formata a data para Português do Brasil (ex: segunda-feira, 13 de outubro de 2025)
    const formattedDate = now.toLocaleDateString('pt-BR', dateOptions);
    // Capitaliza a primeira letra
    const finalDateString = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    document.getElementById('current-date').textContent = finalDateString;

    // 2. Lógica para verificar se está Aberto ou Fechado e destacar o dia
    const dayOfWeek = now.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    const statusBox = document.getElementById('status-box');
    const statusText = document.getElementById('status-text');
    const scheduleMonThu = document.getElementById('schedule-mon-thu');
    const scheduleFri = document.getElementById('schedule-fri');

    // Resetar classes ativas
    statusBox.classList.remove('open', 'closed');
    scheduleMonThu.classList.remove('active-day');
    scheduleFri.classList.remove('active-day');

    let isOpen = false;

    // Verifica se é Segunda (1) a Quinta (4)
    if (dayOfWeek >= 1 && dayOfWeek <= 4) {
        scheduleMonThu.classList.add('active-day');
        // Aberto das 7:00 às 18:00 (considerando até 17:59)
        if (currentHour >= 7 && currentHour < 18) {
            isOpen = true;
        }
    } 
    // Verifica se é Sexta (5)
    else if (dayOfWeek === 5) {
        scheduleFri.classList.add('active-day');
        // Aberto das 7:00 às 17:00 (considerando até 16:59)
        if (currentHour >= 7 && currentHour < 17) {
            isOpen = true;
        }
    }
    // Sábado (6) e Domingo (0) não têm destaque pois estão fechados.

    // 3. Atualizar o indicador visual de status
    if (isOpen) {
        statusBox.classList.add('open');
        statusText.innerHTML = "Atendimento Aberto Agora";
    } else {
        statusBox.classList.add('closed');
        // Mensagem personalizada dependendo se é fim de semana ou apenas fora do horário
        if (dayOfWeek === 0 || dayOfWeek === 6) {
             statusText.innerHTML = "Fechado (Fim de Semana)";
        } else {
             statusText.innerHTML = "Atendimento Fechado Agora";
        }
    }
}