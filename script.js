// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProductTable();
    setupEventListeners();
    setupPhoneMask();
    setupModal();
});

// Load products into the table
function loadProductTable() {
    const tableBody = document.getElementById('tableBody');

    produtos.forEach((produto, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="product-name">${produto.produto}</td>
            <td class="product-code" onclick="showProductModal('${produto.codigo}')">${produto.codigo}</td>
            <td>
                <input 
                    type="number" 
                    class="stock-input" 
                    id="stock_${index}" 
                    min="0" 
                    placeholder="0"
                    onchange="validateStockInput(this)"
                >
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Generate print form - Otimizado para A4
function generatePrintForm() {
    const printTableBody = document.getElementById('printTableBody');
    printTableBody.innerHTML = '';

    produtos.forEach((produto, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td style="padding: 2px; border: 1px solid #000; font-size: 8px;">${produto.produto}</td>
            <td style="padding: 2px; border: 1px solid #000; font-size: 8px;">${produto.codigo}</td>
            <td style="padding: 2px; border: 1px solid #000; width: 20mm; height: 6mm; text-align: center;"></td>
        `;
        printTableBody.appendChild(row);
    });

    // Show print dialog
    setTimeout(() => {
        window.print();
    }, 500);
}

// Setup modal functionality
function setupModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.getElementsByClassName('close')[0];

    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }
}

// Show product modal
function showProductModal(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);
    if (!produto) return;

    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalProductName = document.getElementById('modalProductName');
    const modalProductCode = document.getElementById('modalProductCode');
    const modalProductCategory = document.getElementById('modalProductCategory');
    const modalProductCompatibility = document.getElementById('modalProductCompatibility');

    modalTitle.textContent = produto.produto;
    modalImage.src = produto.imagem;
    modalImage.alt = produto.produto;
    modalProductName.textContent = produto.produto;
    modalProductCode.textContent = produto.codigo;
    modalProductCategory.textContent = produto.categoria;
    modalProductCompatibility.textContent = produto.compatibilidade;

    modal.style.display = 'block';
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('nomeHotel').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const firstStockInput = document.querySelector('.stock-input');
            if (firstStockInput) {
                firstStockInput.focus();
            }
        }
    });

    document.getElementById('email').addEventListener('blur', function() {
        validateEmail(this);
    });
}

// Setup phone mask
function setupPhoneMask() {
    const phoneInput = document.getElementById('telefone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 11) {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 7) {
            value = value.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
        } else if (value.length >= 3) {
            value = value.replace(/(\d{2})(\d+)/, '($1) $2');
        }
        e.target.value = value;
    });
}

// Toggle registration fields
function toggleRegistrationFields() {
    const registrationFields = document.getElementById('registrationFields');
    const atualizarSim = document.getElementById('atualizarSim');

    if (atualizarSim.checked) {
        registrationFields.classList.remove('hidden');
        document.getElementById('nomeResponsavel').setAttribute('required', 'true');
        document.getElementById('telefone').setAttribute('required', 'true');
        document.getElementById('email').setAttribute('required', 'true');
    } else {
        registrationFields.classList.add('hidden');
        document.getElementById('nomeResponsavel').removeAttribute('required');
        document.getElementById('telefone').removeAttribute('required');
        document.getElementById('email').removeAttribute('required');

        document.getElementById('nomeResponsavel').value = '';
        document.getElementById('telefone').value = '';
        document.getElementById('email').value = '';
    }
}

// Validate hotel name
function validateHotelName() {
    const nomeHotel = document.getElementById('nomeHotel').value.trim();
    if (!nomeHotel) {
        showStatus('Nome do Hotel é obrigatório', 'error');
        return false;
    }
    return true;
}

// Validate phone with DDD + 8-9 digits
function validatePhone(phoneValue) {
    // Remove formatting and check if has 10-11 digits (DDD + 8-9 numbers)
    const cleanPhone = phoneValue.replace(/\D/g, '');
    return cleanPhone.length >= 10 && cleanPhone.length <= 11;
}

// Validate stock input
function validateStockInput(input) {
    if (input.value < 0) {
        input.value = 0;
        showStatus('Quantidade não pode ser negativa', 'error');
    }
}

// Validate email
function validateEmail(input) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (input.value && !emailRegex.test(input.value)) {
        input.style.borderColor = '#dc3545';
        showStatus('E-mail inválido', 'error');
    } else {
        input.style.borderColor = '#ddd';
    }
}

// Clear all data
function clearAllData() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
        document.getElementById('nomeHotel').value = '';
        document.getElementById('atualizarNao').checked = true;
        toggleRegistrationFields();

        document.querySelectorAll('.stock-input').forEach(input => {
            input.value = '';
        });

        document.getElementById('trocas').value = '';
        document.getElementById('adicionais').value = '';
        document.getElementById('observacoes').value = '';

        showStatus('Dados limpos com sucesso', 'success');
    }
}

// Show status message
function showStatus(message, type) {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.textContent = message;
    statusDiv.className = `status-message status-${type}`;
    statusDiv.style.display = 'block';

    setTimeout(() => {
        statusDiv.style.display = 'none';
    }, 3000);
}

/**
 * Função auxiliar para validar os campos de cadastro do responsável.
 * Retorna true se válido, false caso contrário.
 */
function validateRegistrationFields() {
    if (!document.getElementById('atualizarSim').checked) {
        return true; // Se não for para atualizar, a validação passa.
    }

    const nome = document.getElementById('nomeResponsavel').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!nome || !telefone || !email) {
        showStatus('Preencha todos os campos obrigatórios do responsável.', 'error');
        return false;
    }
    if (!validatePhone(telefone)) {
        showStatus('Telefone deve ter DDD + 8 a 9 dígitos.', 'error');
        return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showStatus('E-mail do responsável inválido.', 'error');
        return false;
    }
    return true; // Todos os campos são válidos
}

/**
 * Função central que constrói o conteúdo do PDF.
 * @param {jsPDF} doc - A instância do documento jsPDF.
 */
function buildPDFContent(doc) {
    const nomeHotel = document.getElementById('nomeHotel').value || 'Não informado';

    // Cabeçalho do Documento
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('UP ELECTRONICS', 105, 30, { align: 'center' });
    doc.setFontSize(16);
    doc.text('Contagem Estoque UP Electronics', 105, 45, { align: 'center' });
    doc.setFontSize(12);
    doc.text('Conectando seu hóspede à melhor experiência', 105, 55, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.text(`Nome do Hotel: ${nomeHotel}`, 20, 70);

    let yPosition = 85;

    // Seção de Cadastro
    if (document.getElementById('atualizarSim').checked) {
        const nome = document.getElementById('nomeResponsavel').value;
        const telefone = document.getElementById('telefone').value;
        const email = document.getElementById('email').value;
        doc.text(`Responsável: ${nome}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Telefone: ${telefone}`, 20, yPosition);
        yPosition += 7;
        doc.text(`E-mail: ${email}`, 20, yPosition);
        yPosition += 10;
    }

    yPosition += 10;

    // Tabela de Produtos
    doc.setFont('helvetica', 'bold');
    doc.text('PRODUTO', 20, yPosition);
    doc.text('CÓDIGO', 100, yPosition);
    doc.text('ESTOQUE', 150, yPosition);
    doc.line(20, yPosition + 2, 180, yPosition + 2);
    yPosition += 10;

    doc.setFont('helvetica', 'normal');
    produtos.forEach((produto, index) => {
        const stockValue = document.getElementById(`stock_${index}`).value || '0';
        if (yPosition > 250) {
            doc.addPage();
            yPosition = 30;
        }
        doc.text(produto.produto, 20, yPosition);
        doc.text(produto.codigo, 100, yPosition);
        doc.text(stockValue, 150, yPosition);
        yPosition += 8;
    });

    yPosition += 10;

    // Seções de Observações
    const sections = [
        { id: 'trocas', title: 'TROCAS:' },
        { id: 'adicionais', title: 'ADICIONAIS:' },
        { id: 'observacoes', title: 'OBSERVAÇÕES GERAIS:' }
    ];

    sections.forEach(section => {
        const value = document.getElementById(section.id).value;
        if (value) {
            if (yPosition > 240) {
                doc.addPage();
                yPosition = 30;
            }
            doc.setFont('helvetica', 'bold');
            doc.text(section.title, 20, yPosition);
            yPosition += 7;
            doc.setFont('helvetica', 'normal');
            const lines = doc.splitTextToSize(value, 160);
            doc.text(lines, 20, yPosition);
            yPosition += lines.length * 5 + 10;
        }
    });

    // Rodapé
    const now = new Date();
    const timestamp = now.toLocaleString('pt-BR');
    doc.setFontSize(8);
    doc.text(`Gerado em: ${timestamp}`, 20, 285);
}

// Generate PDF

async function generatePDF() {
    const button = document.getElementById('generateBtn');

    if (!validateHotelName() || !validateRegistrationFields()) {
        return;
    }
    if (!confirm('Confirma que a contagem está correta?')) {
        return;
    }

    button.classList.add('loading');
    button.textContent = 'Gerando PDF...';

    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        buildPDFContent(doc);

        const nomeHotel = document.getElementById('nomeHotel').value || 'Hotel';
        const now = new Date();
        const fileName = `Contagem_Estoque_${nomeHotel.replace(/\s+/g, '_')}_${now.getDate()}-${now.getMonth()+1}-${now.getFullYear()}.pdf`;

        doc.save(fileName);
        showStatus('PDF gerado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
        showStatus('Erro ao gerar PDF. Tente novamente.', 'error');
    } finally {
        button.classList.remove('loading');
        button.textContent = 'Gerar PDF Digital';
    }
}

// Show embedded print form
function openPrintForm() {
    // Show the print form container
    const printContainer = document.getElementById('printFormContainer');
    printContainer.classList.add('show-print');
    
    // Update date and time
    atualizarDataHoraPrint();
    
    // Trigger print after a short delay
    setTimeout(function() {
        window.print();
    }, 500);
}

// Close print form
function closePrintForm() {
    const printContainer = document.getElementById('printFormContainer');
    printContainer.classList.remove('show-print');
}

// Update date and time in print form
function atualizarDataHoraPrint() {
    const agora = new Date();
    
    const dia = String(agora.getDate()).padStart(2, '0');
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const ano = agora.getFullYear();
    
    const hora = String(agora.getHours()).padStart(2, '0');
    const minuto = String(agora.getMinutes()).padStart(2, '0');
    
    const dataElement = document.getElementById('data-auto');
    const horaElement = document.getElementById('hora-auto');
    
    if (dataElement) dataElement.textContent = `${dia}/${mes}/${ano}`;
    if (horaElement) horaElement.textContent = `${hora}:${minuto}`;
}

// Update before printing
window.addEventListener('beforeprint', function() {
    atualizarDataHoraPrint();
});

// Send email function
async function sendEmail() {
    const button = document.getElementById('emailBtn');

    if (!validateHotelName() || !validateRegistrationFields()) {
        return;
    }
    if (!confirm('Confirma que os dados estão corretos? O PDF será baixado e deve ser anexado manualmente.')) {
        return;
    }

    button.classList.add('loading');
    button.textContent = 'Processando...';

    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        buildPDFContent(doc);

        const nomeHotel = document.getElementById('nomeHotel').value || 'Hotel';
        const now = new Date();
        const fileName = `Contagem_Estoque_${nomeHotel.replace(/\s+/g, '_')}_${now.getDate()}-${now.getMonth()+1}-${now.getFullYear()}.pdf`;

        doc.save(fileName); // Salva o PDF para o usuário

        // Prepara e abre o cliente de e-mail
        const timestamp = now.toLocaleString('pt-BR');
        const assunto = `Contagem de Estoque - ${nomeHotel}`;
        const corpo = `Olá,\n\nSegue em anexo a contagem de estoque do hotel ${nomeHotel}.\n\nData: ${timestamp}\n\nAtenciosamente,`;
        window.location.href = `mailto:parceiros@upelectronics.com.br?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;

        showStatus('PDF baixado! Cliente de e-mail aberto.', 'success');
    } catch (error) {
        console.error('Erro ao enviar email:', error);
        showStatus('Erro ao enviar email. Tente novamente.', 'error');
    } finally {
        button.classList.remove('loading');
        button.textContent = 'Enviar por Email';
    }
}