function buscar() {
    const termo = document.getElementById('searchInput').value.toLowerCase();
    
    if(termo.includes('pilha')) {
        // manda pra tela pilha
        window.location.href = 'resultado-pilhas.html';
    } else {
        alert('Você buscou por: ' + termo);
    }
}

// poder pesquisar apertando o enter
document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        buscar();
    }
});

document.getElementById('denunciaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const foto = document.getElementById('fileInput').files[0];
    
    // torna obrigatorio colocar imagem na denuncia
    if (!foto) {
        alert(" Anexe uma imagem como evidencia da denúncia");
        return;
    }
});