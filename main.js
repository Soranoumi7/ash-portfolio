document.addEventListener('DOMContentLoaded', () => {
    
  
    const thumbnails = document.querySelectorAll('.cert-thumbnail');
    const modal = document.getElementById('cert-modal');
    const modalCard = document.querySelector('.modal-card');
    
  
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

  
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
         
            const imgSrc = thumb.getAttribute('data-img');
            const title = thumb.getAttribute('data-title');
            const desc = thumb.getAttribute('data-desc');

            
            modalImg.src = imgSrc;
            modalTitle.innerText = title;
            modalDesc.innerText = desc;

            
            modalCard.classList.remove('flipped');

          
            modal.classList.add('active');
        });
    });

   
    modalCard.addEventListener('click', (e) => {
        
        e.stopPropagation();
        modalCard.classList.toggle('flipped');
    });

    
    modal.addEventListener('click', () => {
        
        modal.classList.remove('active');
    });
});