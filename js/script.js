function hamburgerMenu(){
    document.querySelector('.menu-toggle').addEventListener('click', function() {
        this.classList.toggle('active');
        document.getElementById('navBar').classList.toggle('active');
    });
}