const list = document.querySelector('#list');

list.addEventListener('click', openAndClose);

function openAndClose(event) {
    const item = event.target.closest('.faq-item');
    if (!item) return;
    if (event.target.closest('.faq-item__btn')) return;

    const trigger = item.querySelector('.faq-item__trigger');
    const panel = item.querySelector('.faq-item__panel');
    if (!trigger || !panel) return;

    trigger.classList.toggle('open');
    panel.classList.toggle('open');

    playBounce(item);
}

function playBounce(item) {
    item.classList.remove('faq-item--bounce');
    item.offsetWidth;
    item.classList.add('faq-item--bounce');
}
