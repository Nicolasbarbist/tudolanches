const btnAlternarMenu = document.getElementById('btn-alternar-menu');
const menuPaginas = document.getElementById('menu-paginas');
const menuSubcategorias = document.getElementById('menu-subcategorias');

if (btnAlternarMenu && menuPaginas && menuSubcategorias) {
    btnAlternarMenu.addEventListener('click', () => {
        const paginasAbertas = !menuPaginas.classList.contains('menu-oculto');

        if (paginasAbertas) {
            menuPaginas.classList.add('menu-oculto');
            menuSubcategorias.classList.remove('menu-oculto');
            btnAlternarMenu.textContent = '⇄ Outras Opções';
        } else {
            menuPaginas.classList.remove('menu-oculto');
            menuSubcategorias.classList.add('menu-oculto');
            btnAlternarMenu.textContent = '⇄ Voltar às Categorias';
        }
    });
}
