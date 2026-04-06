// Seleccionar todos los botones 'Abrir evidencias'
const botonesEvidencia = document.querySelectorAll('.btn-evidencia');

// Agregar evento click a cada botón
botonesEvidencia.forEach(btn => {
    btn.addEventListener('click', () => {
        // Abrir Google Drive en una nueva pestaña
        window.open(`https://drive.google.com/drive/folders/1vTxgBnUkUHFzk5A2g7LhqyJ6nOaDpoor?usp=sharing`, '_blank');
    });
});