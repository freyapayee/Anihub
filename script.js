const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.nav-links');
const CONTACT_EMAIL=''; // Add AniHub's real contact email here before launch.
menuButton.addEventListener('click',()=>{
  const expanded=menuButton.getAttribute('aria-expanded')==='true';
  menuButton.setAttribute('aria-expanded',String(!expanded));
  menuButton.setAttribute('aria-label',expanded?'Open navigation':'Close navigation');
  navigation.classList.toggle('open',!expanded);
});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
  menuButton.setAttribute('aria-label','Open navigation');
}));

document.querySelector('#contact-form').addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  if(!CONTACT_EMAIL){
    document.querySelector('#form-status').textContent='Thanks for reaching out. AniHub’s contact email has not been added yet.';
    return;
  }
  const values=new FormData(form);
  const subject=encodeURIComponent(`AniHub inquiry from ${values.get('name')}`);
  const body=encodeURIComponent([
    `Name: ${values.get('name')}`,
    `Email: ${values.get('email')}`,
    `Interested in: ${values.get('interest')}`,
    '',
    values.get('message')||''
  ].join('\n'));
  window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
