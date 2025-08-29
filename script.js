document.getElementById('calculate-btn').addEventListener('click', function() {

    const caminhadaDias = parseInt(document.getElementById('caminhada_dias').value) || 0;
    const caminhadaTempo = parseInt(document.getElementById('caminhada_tempo').value) || 0;
    const moderadoDias = parseInt(document.getElementById('moderado_dias').value) || 0;
    const moderadoTempo = parseInt(document.getElementById('moderado_tempo').value) || 0;
    const vigorosoDias = parseInt(document.getElementById('vigoroso_dias').value) || 0;
    const vigorosoTempo = parseInt(document.getElementById('vigoroso_tempo').value) || 0;

    const totalCaminhada = caminhadaDias * caminhadaTempo;
    const totalModerado = moderadoDias * moderadoTempo;
    const totalVigoroso = vigorosoDias * vigorosoTempo;

    const totalDiasAtividade = caminhadaDias + moderadoDias + vigorosoDias;
    
    const scoreTotal = totalCaminhada * 3.3 + totalModerado * 4.0 + totalVigoroso * 8.0;

    let classificacao = '';
    let cor = '';


    // Tenho que arrumar os criterios
    const criterioA = vigorosoDias >= 3 && totalVigoroso >= 1500;
    const criterioB = totalDiasAtividade >= 5 && scoreTotal >= 600;

    if (criterioA || criterioB) {
        classificacao = 'Ativo';
        cor = '#3D99A7';
    } else if (totalDiasAtividade > 0 && scoreTotal > 0) {
        classificacao = 'Irregularmente Ativo';
        cor = '#FBBF24';
    } else {
        classificacao = 'Sedentário';
        cor = '#EF4444';
    }
    
    const criterioMuitoAtivoA = vigorosoDias >= 5 && totalVigoroso >= 1500;
    const criterioMuitoAtivoB = totalDiasAtividade >= 7 && scoreTotal >= 3000;

    if (criterioMuitoAtivoA || criterioMuitoAtivoB) {
        classificacao = 'Muito Ativo';
        cor = '#4ADE80';
    }

    const resultElement = document.getElementById('result-text');
    resultElement.textContent = classificacao;
    resultElement.style.color = cor;
});